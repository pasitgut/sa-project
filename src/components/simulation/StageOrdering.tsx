"use client";

import { useAuth } from "@/hooks/useAuth";
import { useScenario } from "@/hooks/useScenario";
import { saveSimulationResult } from "@/lib/firebase/firestore";
import { SimulationScenario } from "@/types";
import {
  closestCenter,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { useMemo, useState } from "react";

interface Props {
  scenario: SimulationScenario;
  onNext: () => void;
}

type OrderingItem = {
  id: string;
  text: string;
  correctPosition: number;
};

export default function StageOrdering({ scenario, onNext }: Props) {
  const orderingItems = scenario.orderingActivity.items;

  // ====== ZUSTAND ======
  const setActivity2Order = useScenario((state) => state.setActivity2Order);
  const buildResult = useScenario((state) => state.buildResult);

  // ====== LOCAL STATE ======
  const [availableItems, setAvailableItems] =
    useState<OrderingItem[]>(orderingItems);
  const [selectedSlots, setSelectedSlots] = useState<(OrderingItem | null)[]>(
    Array(orderingItems.length).fill(null),
  );
  const [activeItem, setActiveItem] = useState<OrderingItem | null>(null);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "correct" | "incorrect"
  >("idle");

  // ใช้เช็คว่าเคยกดส่งคำตอบไปหรือยัง เพื่อเก็บ First Order
  const [hasSubmitted, setHasSubmitted] = useState(false);
  // ใช้สำหรับแสดง Loading ตอนบันทึกข้อมูล
  const [isSaving, setIsSaving] = useState(false);

  const { profile } = useAuth();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragStart = (event: DragStartEvent) => {
    if (submitStatus !== "idle") return;
    const { active } = event;
    const item =
      availableItems.find((i) => i.id === active.id) ||
      selectedSlots.find((i) => i?.id === active.id);
    if (item) setActiveItem(item);
  };

  const handleDragOver = (event: DragOverEvent) => {
    if (submitStatus !== "idle") return;
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveItem(null);
    if (submitStatus !== "idle") return;

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // 1. หาว่าลากมาจากไหน (Source)
    let source: "available" | number = "available";
    const slotIndex = selectedSlots.findIndex((item) => item?.id === activeId);
    if (slotIndex !== -1) {
      source = slotIndex;
    }

    // 2. หาว่าไปปล่อยที่ไหน (Destination)
    let destination: "available" | number | null = null;
    if (
      overId === "available-droppable" ||
      availableItems.some((i) => i.id === overId)
    ) {
      destination = "available";
    } else if (overId.startsWith("slot-")) {
      destination = parseInt(overId.replace("slot-", ""), 10);
    } else {
      const overSlotIndex = selectedSlots.findIndex(
        (item) => item?.id === overId,
      );
      if (overSlotIndex !== -1) {
        destination = overSlotIndex;
      }
    }

    if (destination === null || source === destination) return;

    const activeItem =
      source === "available"
        ? availableItems.find((i) => i.id === activeId)!
        : selectedSlots[source]!;

    // ====== กรณีที่ 1: ลากจากซ้าย ไปลงช่องขวา ======
    if (source === "available" && typeof destination === "number") {
      const itemInSlot = selectedSlots[destination];
      setAvailableItems((prev) => {
        const newItems = prev.filter((i) => i.id !== activeId);
        if (itemInSlot) newItems.push(itemInSlot);
        return newItems;
      });
      setSelectedSlots((prev) => {
        const newSlots = [...prev];
        newSlots[destination] = activeItem;
        return newSlots;
      });
    }
    // ====== กรณีที่ 2: ลากจากช่องขวา กลับไปซ้าย ======
    else if (typeof source === "number" && destination === "available") {
      setSelectedSlots((prev) => {
        const newSlots = [...prev];
        newSlots[source] = null;
        return newSlots;
      });
      setAvailableItems((prev) => [...prev, activeItem]);
    }
    // ====== กรณีที่ 3: ลากสลับช่องฝั่งขวาด้วยกันเอง ======
    else if (typeof source === "number" && typeof destination === "number") {
      setSelectedSlots((prev) => {
        const newSlots = [...prev];
        const temp = newSlots[destination];
        newSlots[destination] = activeItem;
        newSlots[source] = temp;
        return newSlots;
      });
    }
    // ====== กรณีที่ 4: สลับลำดับฝั่งซ้าย ======
    else if (source === "available" && destination === "available") {
      const oldIndex = availableItems.findIndex((i) => i.id === activeId);
      const newIndex = availableItems.findIndex((i) => i.id === overId);
      if (oldIndex !== newIndex) {
        setAvailableItems((items) => arrayMove(items, oldIndex, newIndex));
      }
    }
  };

  const isAllCorrect = useMemo(() => {
    if (selectedSlots.includes(null)) return false;
    return selectedSlots.every(
      (item, index) => item?.correctPosition === index,
    );
  }, [selectedSlots]);

  const checkOrder = () => {
    if (selectedSlots.includes(null)) {
      alert("กรุณาเลือกข้อความใส่ให้ครบทุกช่อง");
      return;
    }

    // บันทึกลำดับแรกลง Zustand (First Order)
    if (!hasSubmitted) {
      const currentOrderTexts = selectedSlots.map((slot) => {
        return slot?.text || ""; // ดึง text ออกมาตรงๆ
      });

      // บันทึกลง Zustand (ตอนนี้ค่าจะเป็น ["ข้อความ1", "ข้อความ2", ...])
      setActivity2Order(currentOrderTexts);
      setHasSubmitted(true);
    }

    setSubmitStatus(isAllCorrect ? "correct" : "incorrect");
  };

  const resetGame = () => {
    setAvailableItems(orderingItems);
    setSelectedSlots(Array(orderingItems.length).fill(null));
    setSubmitStatus("idle");
  };

  const handleNextWithSave = async () => {
    setIsSaving(true);
    try {
      // สร้าง Payload ตาม ScenarioResult Type
      const result = buildResult();

      if (result) {
        // บันทึกลง Firebase
        // console.log("Result: ", result);
        if (profile) {
          await saveSimulationResult(profile?.uid!, result);
          onNext(); // เปลี่ยนหน้า
        }
      } else {
        alert(
          "ไม่สามารถบันทึกข้อมูลได้ เนื่องจากข้อมูลไม่ครบถ้วน (กรุณาทำกิจกรรมก่อนหน้าให้ครบ)",
        );
      }
    } catch (error) {
      console.error("Error saving simulation result:", error);
      alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล กรุณาลองใหม่อีกครั้ง");
    } finally {
      setIsSaving(false);
    }
  };

  const allMoved = availableItems.length === 0;

  const selectedItemIds = selectedSlots
    .map((item) => item?.id)
    .filter(Boolean) as string[];

  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 items-start justify-center px-4">
      {/* LEFT IMAGE */}
      <div className="hidden lg:flex lg:w-1/4 flex-col items-center justify-center self-center">
        <Image
          src={scenario.images.patient}
          alt="Patient"
          width={500}
          height={500}
          className="w-full max-w-[340px] xl:max-w-[400px] object-contain drop-shadow-lg transition-transform duration-300 hover:scale-105"
        />
      </div>
      {/* MAIN GAME AREA */}
      <div className="w-full lg:w-2/4 bg-[#F4F4F4] border-4 border-[#2D8CBA] rounded-[32px] p-8 shadow-lg">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-xl lg:text-2xl font-bold text-[#2D8CBA]">
            {scenario.orderingActivity.instruction}
          </h2>
          <p className="text-gray-500 text-sm mt-2">
            ให้ลากข้อความฝั่งซ้ายไปใส่ในช่องฝั่งขวาตามลำดับ
          </p>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          onDragOver={handleDragOver}
        >
          <div
            className={`flex flex-col md:flex-row gap-6 transition-all duration-500 ease-in-out items-start ${
              allMoved ? "justify-center" : ""
            }`}
          >
            {/* LEFT SIDE (AVAILABLE) */}
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${
                allMoved ? "w-0 opacity-0" : "w-full md:w-1/2"
              }`}
            >
              <DroppableArea id="available-droppable">
                <SortableContext
                  items={availableItems.map((i) => i.id)}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-4">
                    {availableItems.map((item) => (
                      <div
                        key={item.id}
                        className="min-h-[72px] h-auto flex flex-col"
                      >
                        <SortableItem
                          id={item.id}
                          item={item}
                          // เพิ่ม w-full และ min-h-[72px] พร้อมปรับ leading-tight เพื่อให้บรรทัดไม่ห่างเกินไป
                          className="w-full h-full min-h-[72px] bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl px-5 py-3 font-semibold shadow-sm leading-tight"
                        />
                      </div>
                    ))}
                  </div>
                </SortableContext>
              </DroppableArea>
            </div>

            {/* RIGHT SIDE (SLOTS) */}
            <div
              className={`transition-all duration-500 ease-in-out ${
                allMoved
                  ? "w-full md:w-2/3 mx-auto scale-[1.02] translate-y-2"
                  : "w-full md:w-1/2"
              }`}
            >
              <SortableContext
                items={selectedItemIds}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-4">
                  {selectedSlots.map((item, index) => {
                    let boxStyle =
                      "bg-white border-2 border-dashed border-gray-300 text-gray-400";

                    if (item) {
                      boxStyle =
                        "bg-white border-2 border-solid border-gray-300 text-gray-800";
                    }

                    if (item && submitStatus !== "idle") {
                      boxStyle =
                        item.correctPosition === index
                          ? "bg-green-100 border-2 border-solid border-green-500 text-gray-800"
                          : "bg-red-100 border-2 border-solid border-red-500 text-gray-800";
                    }

                    return (
                      // เปลี่ยนจาก h-[64px] เป็น min-h-[72px] h-auto
                      <div
                        key={`slot-${index}`}
                        className="min-h-[72px] h-auto flex flex-col"
                      >
                        <DroppableSlot id={`slot-${index}`}>
                          {item ? (
                            <SortableItem
                              id={item.id}
                              item={item}
                              // เพิ่ม w-full min-h-[72px] และ leading-tight
                              className={`w-full h-full min-h-18 rounded-xl px-4 py-3 font-medium leading-tight ${boxStyle}`}
                            />
                          ) : (
                            <div
                              // เพิ่ม w-full min-h-[72px]
                              className={`w-full h-full min-h-18 rounded-xl flex items-center justify-center text-sm ${boxStyle}`}
                            >
                              วางลำดับที่ {index + 1}
                            </div>
                          )}
                        </DroppableSlot>
                      </div>
                    );
                  })}
                </div>
              </SortableContext>
            </div>
          </div>

          <DragOverlay>
            {activeItem ? (
              <div className="px-6 py-3 bg-[#2D8CBA] text-white rounded-xl shadow-xl font-semibold opacity-90 cursor-grabbing">
                {activeItem.text}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-full lg:w-1/4 flex flex-col items-center justify-center space-y-8 py-8 lg:py-0 self-center">
        {/* รูปภาพ - ปรับให้เรียงแนวตั้งและขนาดใหญ่ขึ้น */}
        <div className="flex flex-col items-center justify-center gap-6 w-full">
          {/* ภาพแรก (Info) - ปรับให้ใหญ่ขึ้นและเด่นกว่า */}
          <Image
            alt="Info"
            src={scenario.images.info}
            width={280}
            height={280}
            className="object-contain w-full max-w-[280px] drop-shadow-md"
          />

          {/* ภาพที่สอง (Stethoscope) - ปรับให้เล็กลงมาหน่อยเพื่อเป็นส่วนเสริม */}
          <Image
            alt="Stethoscope"
            src="/assets/stethoscope.png"
            width={180}
            height={180}
            className="object-contain w-2/3 max-w-[180px] drop-shadow-md"
          />
        </div>

        {/* ข้อความและปุ่ม - ปรับขนาดและจัดกึ่งกลาง */}
        <div className="flex flex-col items-center space-y-6 w-full px-2">
          <p className="text-gray-600 text-base lg:text-lg text-center font-medium leading-relaxed">
            {/*กรุณาลาก stethoscope ไปที่ปอดเพื่อฟังเสียง*/}
          </p>

          <div className="w-full flex justify-center pt-2">
            {submitStatus === "idle" && (
              <button
                onClick={checkOrder}
                className="bg-[#2D8CBA] text-white px-10 py-4 text-lg rounded-full font-bold shadow-lg hover:bg-[#24769c] transition-all transform hover:scale-105"
              >
                ยืนยันคำตอบ
              </button>
            )}
            {submitStatus === "incorrect" && (
              <button
                onClick={resetGame}
                className="bg-red-500 text-white px-10 py-4 text-lg rounded-full font-bold shadow-lg hover:bg-red-600 transition-all transform hover:scale-105"
              >
                ทำอีกครั้ง
              </button>
            )}
            {submitStatus === "correct" && (
              <button
                onClick={handleNextWithSave}
                disabled={isSaving}
                className={`${
                  isSaving
                    ? "bg-green-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 animate-bounce"
                } text-white px-10 py-4 text-lg rounded-full font-bold shadow-lg min-w-[180px]`}
              >
                {isSaving ? "กำลังบันทึก..." : "ถัดไป"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ====== SUB COMPONENTS ======
// (เนื้อหา SortableItem, DroppableArea, DroppableSlot เหมือนเดิมเลยครับ ผมละไว้เพื่อความกระชับ)
function SortableItem({
  id,
  item,
  className,
}: {
  id: string;
  item: OrderingItem;
  className?: string;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`rounded-xl shadow-sm cursor-grab active:cursor-grabbing px-5 py-3 text-sm md:text-base flex items-center justify-center text-center touch-none ${className || "bg-white border border-gray-200"}`}
    >
      {item.text}
    </div>
  );
}

function DroppableArea({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={`min-h-[300px] p-2 rounded-2xl transition-colors duration-200 ${isOver ? "bg-gray-200/50" : ""}`}
    >
      {children}
    </div>
  );
}

function DroppableSlot({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      className={`h-full rounded-xl transition-all duration-200 ${isOver ? "ring-4 ring-[#2D8CBA]/40 scale-[1.03]" : ""}`}
    >
      {children}
    </div>
  );
}
