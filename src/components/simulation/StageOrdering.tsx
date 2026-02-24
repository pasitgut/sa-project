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
import { useEffect, useMemo, useState } from "react";

interface Props {
  scenario: SimulationScenario;
  onNext: () => void;
  onPrev: () => void;
}

type OrderingItem = {
  id: string;
  text: string;
  correctPosition: number;
};

export default function StageOrdering({ scenario, onNext, onPrev }: Props) {
  const orderingItems = scenario.orderingActivity.items;

  // ====== ZUSTAND ======
  const setActivity2Order = useScenario((state) => state.setActivity2Order);
  const buildResult = useScenario((state) => state.buildResult);

  // ====== SCREEN DETECTION (เพื่อเลี่ยง Hydration Error ใน Next.js) ======
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // น้อยกว่า 768px ถือว่าเป็น Mobile
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    // สุ่มตำแหน่งข้อความเมื่อเริ่มต้น
    const shuffled = [...orderingItems].sort(() => Math.random() - 0.5);
    setAvailableItems(shuffled);
    setMobileItems(shuffled);

    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ====== LOCAL STATE ======
  const [availableItems, setAvailableItems] =
    useState<OrderingItem[]>(orderingItems);
  const [selectedSlots, setSelectedSlots] = useState<(OrderingItem | null)[]>(
    Array(orderingItems.length).fill(null),
  );
  const [mobileItems, setMobileItems] = useState<OrderingItem[]>(orderingItems);
  const [activeItem, setActiveItem] = useState<OrderingItem | null>(null);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "correct" | "incorrect"
  >("idle");

  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { profile } = useAuth();

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // ====== DRAG HANDLERS (SHARED) ======
  const handleDragStart = (event: DragStartEvent) => {
    if (submitStatus !== "idle") return;
    const { active } = event;
    const item =
      availableItems.find((i) => i.id === active.id) ||
      selectedSlots.find((i) => i?.id === active.id) ||
      mobileItems.find((i) => i.id === active.id);
    if (item) setActiveItem(item);
  };

  // ====== DRAG HANDLERS (MOBILE) ======
  const handleMobileDragEnd = (event: DragEndEvent) => {
    setActiveItem(null);
    if (submitStatus !== "idle") return;

    const { active, over } = event;
    if (!over || active.id === over.id) return;

    setMobileItems((items) => {
      const oldIndex = items.findIndex((i) => i.id === active.id);
      const newIndex = items.findIndex((i) => i.id === over.id);
      return arrayMove(items, oldIndex, newIndex);
    });
  };

  // ====== DRAG HANDLERS (DESKTOP) ======
  const handleDesktopDragOver = (event: DragOverEvent) => {
    if (submitStatus !== "idle") return;
  };

  const handleDesktopDragEnd = (event: DragEndEvent) => {
    setActiveItem(null);
    if (submitStatus !== "idle") return;

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    let source: "available" | number = "available";
    const slotIndex = selectedSlots.findIndex((item) => item?.id === activeId);
    if (slotIndex !== -1) {
      source = slotIndex;
    }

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
    } else if (typeof source === "number" && destination === "available") {
      setSelectedSlots((prev) => {
        const newSlots = [...prev];
        newSlots[source] = null;
        return newSlots;
      });
      setAvailableItems((prev) => [...prev, activeItem]);
    } else if (typeof source === "number" && typeof destination === "number") {
      setSelectedSlots((prev) => {
        const newSlots = [...prev];
        const temp = newSlots[destination];
        newSlots[destination] = activeItem;
        newSlots[source] = temp;
        return newSlots;
      });
    } else if (source === "available" && destination === "available") {
      const oldIndex = availableItems.findIndex((i) => i.id === activeId);
      const newIndex = availableItems.findIndex((i) => i.id === overId);
      if (oldIndex !== newIndex) {
        setAvailableItems((items) => arrayMove(items, oldIndex, newIndex));
      }
    }
  };

  // ====== VALIDATION & SUBMISSION ======
  const checkOrder = () => {
    if (!isMobile && selectedSlots.includes(null)) {
      alert("กรุณาเลือกข้อความใส่ให้ครบทุกช่อง");
      return;
    }

    const currentTexts = isMobile
      ? mobileItems.map((item) => item.text)
      : selectedSlots.map((slot) => slot?.text || "");

    if (!hasSubmitted) {
      setActivity2Order(currentTexts);
      setHasSubmitted(true);
    }

    const isAllCorrect = isMobile
      ? mobileItems.every((item, index) => item.correctPosition === index)
      : selectedSlots.every((item, index) => item?.correctPosition === index);

    setSubmitStatus(isAllCorrect ? "correct" : "incorrect");
  };

  const resetGame = () => {
    const shuffled = [...orderingItems].sort(() => Math.random() - 0.5);
    setAvailableItems(shuffled);
    setSelectedSlots(Array(orderingItems.length).fill(null));
    setMobileItems(shuffled);
    setSubmitStatus("idle");
  };

  const handleNextWithSave = async () => {
    setIsSaving(true);
    try {
      const result = buildResult();

      if (!profile || !profile.uid) {
        alert("ไม่พบข้อมูลผู้ใช้งาน กรุณาเข้าสู่ระบบใหม่อีกครั้ง");
        setIsSaving(false);
        return;
      }

      if (result) {
        await saveSimulationResult(profile.uid, result);
        onNext();
      } else {
        alert(
          "ไม่สามารถบันทึกข้อมูลได้ เนื่องจากข้อมูลไม่ครบถ้วน (กรุณาทำกิจกรรมก่อนหน้าให้ครบ)",
        );
      }
    } catch (error: any) {
      console.error("Error saving simulation result:", error);
      const msg = error?.message || String(error);
      if (msg.toLowerCase().includes("offline") || msg.toLowerCase().includes("network")) {
        alert("การเชื่อมต่ออินเทอร์เน็ตมีปัญหา กรุณาลองใหม่อีกครั้ง");
      } else if (msg.toLowerCase().includes("permission")) {
        alert("เซสชันหมดอายุหรือไม่มีสิทธิ์ กรุณาเข้าสู่ระบบใหม่อีกครั้ง");
      } else {
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล (" + msg + ") กรุณาลองใหม่อีกครั้ง");
      }
    } finally {
      setIsSaving(false);
    }
  };

  if (!mounted) return null;

  const allMoved = availableItems.length === 0;
  const selectedItemIds = selectedSlots
    .map((item) => item?.id)
    .filter(Boolean) as string[];

  return (
    <div className=" mx-auto px-4 py-8 flex flex-col items-center w-full">
      {/* MAIN GAME AREA - ขยายเต็มพื้นที่ */}
      <div className="w-full bg-[#F4F4F4] border-4 border-[#2D8CBA] rounded-[32px] p-6 lg:p-10 shadow-lg flex flex-col">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl lg:text-3xl font-bold text-[#2D8CBA]">
            {scenario.orderingActivity.instruction}
          </h2>
          <p className="text-gray-500 text-sm md:text-base mt-2">
            {isMobile
              ? "ลากข้อความขึ้นหรือลงเพื่อเรียงลำดับให้ถูกต้อง"
              : "ให้ลากข้อความฝั่งซ้ายไปใส่ในช่องฝั่งขวาตามลำดับ"}
          </p>
        </div>

        {isMobile ? (
          /* ================= MOBILE UI (ONE LIST REORDERING) ================= */
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleMobileDragEnd}
          >
            <div className="w-full max-w-2xl mx-auto space-y-4 mb-8">
              <SortableContext
                items={mobileItems.map((i) => i.id)}
                strategy={verticalListSortingStrategy}
              >
                {mobileItems.map((item, index) => {
                  let boxStyle =
                    "bg-white border-2 border-solid border-gray-300 text-gray-800";
                  if (submitStatus !== "idle") {
                    boxStyle =
                      item.correctPosition === index
                        ? "bg-green-100 border-2 border-solid border-green-500 text-gray-800"
                        : "bg-red-100 border-2 border-solid border-red-500 text-gray-800";
                  }

                  return (
                    <div
                      key={item.id}
                      className="min-h-[72px] h-auto flex flex-col relative"
                    >
                      <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-[#2D8CBA] text-white rounded-full text-sm font-bold shadow-md z-10">
                        {index + 1}
                      </div>
                      <SortableItem
                        id={item.id}
                        item={item}
                        className={`w-full h-full min-h-[72px] pl-10 pr-4 py-3 rounded-xl font-semibold shadow-sm leading-tight transition-colors ${boxStyle}`}
                      />
                    </div>
                  );
                })}
              </SortableContext>
            </div>
            <DragOverlay>
              {activeItem ? (
                <div className="px-6 py-3 bg-[#2D8CBA] text-white rounded-xl shadow-xl font-semibold opacity-90 cursor-grabbing">
                  {activeItem.text}
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        ) : (
          /* ================= DESKTOP & IPAD UI (TWO COLUMNS) ================= */
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDesktopDragEnd}
            onDragOver={handleDesktopDragOver}
          >
            <div
              className={`flex flex-col md:flex-row gap-8 transition-all duration-500 ease-in-out items-start mb-8 ${allMoved ? "justify-center" : ""
                }`}
            >
              {/* LEFT SIDE (AVAILABLE) */}
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${allMoved ? "w-0 opacity-0" : "w-full md:w-1/2"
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
                className={`transition-all duration-500 ease-in-out ${allMoved
                  ? "w-full md:w-3/4 mx-auto scale-[1.02] translate-y-2"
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
                      if (item)
                        boxStyle =
                          "bg-white border-2 border-solid border-gray-300 text-gray-800";
                      if (item && submitStatus !== "idle") {
                        boxStyle =
                          item.correctPosition === index
                            ? "bg-green-100 border-2 border-solid border-green-500 text-gray-800"
                            : "bg-red-100 border-2 border-solid border-red-500 text-gray-800";
                      }

                      return (
                        <div
                          key={`slot-${index}`}
                          className="min-h-[72px] h-auto flex flex-col"
                        >
                          <DroppableSlot id={`slot-${index}`}>
                            {item ? (
                              <SortableItem
                                id={item.id}
                                item={item}
                                className={`w-full h-full min-h-[72px] rounded-xl px-4 py-3 font-medium leading-tight ${boxStyle}`}
                              />
                            ) : (
                              <div
                                className={`w-full h-full min-h-[72px] rounded-xl flex items-center justify-center text-sm ${boxStyle}`}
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
        )}

        {/* ================= BUTTONS AREA ================= */}
        <div className="w-full flex justify-center pt-8 border-t-2 border-gray-200 mt-auto gap-2">
          <button
            onClick={onPrev}
            className="bg-gray-500 text-white px-12 py-4 text-lg md:text-xl rounded-full font-bold shadow-lg hover:bg-gray-600 transition-all transform hover:scale-105"
          >
            ย้อนกลับ
          </button>
          {submitStatus === "idle" && (
            <button
              onClick={checkOrder}
              className="bg-[#2D8CBA] text-white px-12 py-4 text-lg md:text-xl rounded-full font-bold shadow-lg hover:bg-[#24769c] transition-all transform hover:scale-105"
            >
              ยืนยันคำตอบ
            </button>
          )}
          {submitStatus === "incorrect" && (
            <button
              onClick={resetGame}
              className="bg-red-500 text-white px-12 py-4 text-lg md:text-xl rounded-full font-bold shadow-lg hover:bg-red-600 transition-all transform hover:scale-105"
            >
              ทำอีกครั้ง
            </button>
          )}
          {submitStatus === "correct" && (
            <button
              onClick={handleNextWithSave}
              disabled={isSaving}
              className={`${isSaving
                ? "bg-green-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 animate-bounce"
                } text-white px-12 py-4 text-lg md:text-xl rounded-full font-bold shadow-lg min-w-[200px]`}
            >
              {isSaving ? "กำลังบันทึก..." : "ถัดไป"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ====== SUB COMPONENTS ======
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
      className={`rounded-xl shadow-sm cursor-grab active:cursor-grabbing px-5 py-3 text-sm md:text-base flex items-center justify-center text-center touch-none ${className || "bg-white border border-gray-200"
        }`}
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
      className={`min-h-[300px] p-2 rounded-2xl transition-colors duration-200 ${isOver ? "bg-gray-200/50" : ""
        }`}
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
      className={`h-full rounded-xl transition-all duration-200 ${isOver ? "ring-4 ring-[#2D8CBA]/40 scale-[1.03]" : ""
        }`}
    >
      {children}
    </div>
  );
}
