"use client";

import { SimulationScenario } from "@/types";
import {
  DndContext,
  DragOverEvent,
  pointerWithin,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import { useRef, useState } from "react";
import ProtectedRoute from "../layout/ProtectedRoute";
import { ArrowRight } from "lucide-react";
import { useScenario } from "@/hooks/useScenario";

interface Props {
  scenario: SimulationScenario;
  onNext: () => void;
}

export default function StageDiagnosis({ scenario, onNext }: Props) {
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  /* ------------------- Drag Logic ------------------- */

  const handleDragOver = (event: DragOverEvent) => {
    const zoneId = event.over?.id as string | undefined;
    if (!zoneId) return;

    const zone = scenario.droppableZones.find((z) => z.id === zoneId);
    if (!zone) return;

    if (activeZone !== zoneId) {
      if (audioRef.current) {
        audioRef.current.src = zone.audioUrl;
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
      setActiveZone(zoneId);
    }
  };

  const handleDragEnd = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setActiveZone(null);
  };

  /* ------------------- Answer Logic ------------------- */

  const toggleChoice = (index: number) => {
    if (submitted) return;

    setSelectedIndexes((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index],
    );
  };

  const checkCorrect = () => {
    const sortedSelected = [...selectedIndexes].sort();
    const sortedCorrect = [...scenario.correctDiagnosis].sort();

    return JSON.stringify(sortedSelected) === JSON.stringify(sortedCorrect);
  };

  const setDiagnosis = useScenario((state) => state.setActivity1answer);

  const handleSubmit = () => {
    const selectedValues = selectedIndexes.map(
      (index) => scenario.diagnosisOptions[index],
    );

    setDiagnosis(selectedValues);

    setSubmitted(true);
  };

  /* ------------------- UI ------------------- */
  return (
    <DndContext
      collisionDetection={pointerWithin}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <ProtectedRoute>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left: Patient Info */}
          <div className="flex-1 space-y-6">
            <h2 className="text-3xl font-bold text-[#2D8CBA]">
              Patient information
            </h2>

            <div className="space-y-4 text-gray-700">
              <p className="text-xl font-bold">ข้อมูลผู้ป่วย</p>
              <div className="space-y-1">
                <p>
                  <span className="font-semibold">Dx:</span>
                </p>
                <p>
                  <span className="font-semibold">CC:</span>
                </p>
                <p>
                  <span className="font-semibold">PH:</span>
                </p>
              </div>
              <div>
                <p className="font-semibold mb-1">สภาพแรกพบ:</p>
                <p className="pl-4 border-l-4 border-[#2D8CBA]"></p>
              </div>
            </div>
          </div>

          {/* Mid: Image */}
          <div className="flex-1 flex justify-center content-center">
            <PatientWithZones
              image={scenario.images.patient}
              zones={scenario.droppableZones}
              activeZone={activeZone}
            />
          </div>

          {/* Right: Monitor & Question */}
          <div className="flex-1 w-full max-w-md mx-auto space-y-6">
            <div className="flex gap-6 ">
              <Image
                alt="Info"
                src={scenario.images.info}
                width={250}
                height={250}
                className="object-contain"
              />

              <DraggableStethoscope />
            </div>

            <div className="space-y-4">
              <p className="text-gray-500 text-sm text-center">
                กรุณาลาก stethoscope ไปที่ปอดเพื่อฟังเสียง
              </p>

              <div className="space-y-3">
                {scenario.diagnosisOptions.map((choice, index) => {
                  const selected = selectedIndexes.includes(index);
                  const correct = scenario.correctDiagnosis.includes(index);

                  let btnClass =
                    "border-2 border-[#2D8CBA] text-[#2D8CBA] bg-white";

                  if (submitted) {
                    if (correct)
                      btnClass = "bg-green-500 text-white border-green-500";
                    else if (selected && !correct)
                      btnClass = "bg-red-500 text-white border-red-500";
                    else btnClass = "border-gray-300 text-gray-400 bg-gray-100";
                  } else if (selected) {
                    btnClass = "bg-[#2D8CBA] text-white";
                  }

                  return (
                    <button
                      key={choice}
                      onClick={() => toggleChoice(index)}
                      disabled={submitted}
                      className={`w-full py-3 rounded-full font-bold transition-all ${btnClass}`}
                    >
                      {choice}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center pt-4">
                {!submitted ? (
                  <button
                    onClick={handleSubmit}
                    disabled={selectedIndexes.length === 0}
                    className="bg-[#2D8CBA] text-white px-8 py-2 rounded-full font-bold"
                  >
                    ตรวจคำตอบ
                  </button>
                ) : (
                  <button
                    onClick={onNext}
                    className="bg-[#2D8CBA] text-white px-8 py-2 rounded-full font-bold flex items-center gap-2"
                  >
                    ถัดไป <ArrowRight size={18} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        <audio ref={audioRef} preload="auto" />
      </ProtectedRoute>
    </DndContext>
  );
}

function DraggableStethoscope() {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: "stethoscope",
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="cursor-grab active:cursor-grabbing"
    >
      <Image
        alt="Stethoscope"
        src="/assets/stethoscope.png"
        width={300}
        height={300}
      />
    </div>
  );
}
function DroppableZone({
  id,
  position,
  activeZone,
}: {
  id: string;
  position: string;
  activeZone: string | null;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const isActive = activeZone === id;

  return (
    <div
      ref={setNodeRef}
      className={`
        absolute ${position}
        w-4 h-4
        rounded-full border shadow
        -translate-x-1/2 -translate-y-1/2
        transition-all duration-150
        ${
          isActive
            ? "bg-green-500 border-green-600 animate-ping"
            : isOver
              ? "bg-blue-500 border-blue-600"
              : "bg-red-400 border-red-500"
        }
      `}
    />
  );
}

function PatientWithZones({
  image,
  zones,
  activeZone,
}: {
  image: string;
  zones: SimulationScenario["droppableZones"];
  activeZone: string | null;
}) {
  return (
    <div className="relative w-full max-w-xl aspect-video">
      <Image src={image} alt="Patient" fill className="object-contain" />

      {zones.map((zone) => (
        <DroppableZone
          key={zone.id}
          id={zone.id}
          position={zone.position}
          activeZone={activeZone}
        />
      ))}
    </div>
  );
}
