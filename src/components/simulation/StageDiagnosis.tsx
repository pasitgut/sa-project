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
import { useEffect, useRef, useState } from "react";
import ProtectedRoute from "../layout/ProtectedRoute";
import { ArrowRight } from "lucide-react";
import { useScenario } from "@/hooks/useScenario";

interface Props {
  scenario: SimulationScenario;
  onNext: () => void;
}

export default function StageDiagnosis({ scenario, onNext }: Props) {
  if (!scenario) {
    return <div>กำลังโหลดข้อมูล... หรือไม่พบข้อมูล Scenario</div>;
  }
  const [activeZone, setActiveZone] = useState<string | null>(null);
  const [selectedIndexes, setSelectedIndexes] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const unlockAudio = () => {
      if (audioRef.current) {
        audioRef.current.src =
          "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
        const p = audioRef.current.play();
        if (p !== undefined) {
          p.then(() => {
            if (audioRef.current) {
              audioRef.current.pause();
              audioRef.current.currentTime = 0;
            }
          }).catch(() => {});
        }
        document.removeEventListener("touchstart", unlockAudio);
        document.removeEventListener("click", unlockAudio);
      }
    };
    document.addEventListener("touchstart", unlockAudio);
    document.addEventListener("click", unlockAudio);
    return () => {
      document.removeEventListener("touchstart", unlockAudio);
      document.removeEventListener("click", unlockAudio);
    };
  }, []);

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
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch((error) => {
            console.warn("Audio play blocked:", error);
          });
        }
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
                <p>{scenario.description}</p>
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
            {/* ปรับแก้ตรงนี้ เพิ่ม flex-wrap และ justify-center */}
            <div className="flex flex-wrap justify-center items-center gap-6">
              <div className="w-2/3 min-w-[320px]">
                <Image
                  alt="Info"
                  src={scenario.images.info}
                  width={800}
                  height={500}
                  className="w-full h-auto object-contain"
                />
              </div>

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

              <div className="flex justify-center pt-4 pb-12 lg:pb-0">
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
      // เพิ่ม w-2/5 หรือกำหนดขนาดให้สัมพันธ์กับหน้าจอ
      className="cursor-grab active:cursor-grabbing touch-none w-2/5 min-w-[120px]"
    >
      <Image
        alt="Stethoscope"
        src="/assets/stethoscope.png"
        width={300}
        height={300}
        // ปรับให้รูปภาพ scale ตามขนาดกล่อง
        className="w-full h-auto object-contain drop-shadow-md"
      />
    </div>
  );
}
function DroppableZone({
  id,
  left,
  top,
  activeZone,
}: {
  id: string;
  left: number;
  top: number;
  activeZone: string | null;
}) {
  const { setNodeRef, isOver } = useDroppable({ id });
  const isActive = activeZone === id;

  return (
    <div
      ref={setNodeRef}
      style={{
        position: "absolute",
        left,
        top,
        transform: "translate(-50%, -50%)",
      }}
      className={`
        w-4 h-4
        rounded-full border shadow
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

/**
 * Renders the patient image and overlays drop zones at positions that
 * are relative to the *rendered* image (not the container), so they
 * stay correctly placed at every viewport size.
 */
function PatientWithZones({
  image,
  zones,
  activeZone,
}: {
  image: string;
  zones: SimulationScenario["droppableZones"];
  activeZone: string | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Pixel rect of the actual rendered image inside the container
  const [imgRect, setImgRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
  } | null>(null);

  const computeImgRect = () => {
    const img = imgRef.current;
    const container = containerRef.current;
    if (!img || !container) return;

    const naturalW = img.naturalWidth;
    const naturalH = img.naturalHeight;
    if (!naturalW || !naturalH) return;

    const containerW = container.clientWidth;
    const containerH = container.clientHeight;

    // object-contain: scale to fit while preserving aspect ratio
    const scale = Math.min(containerW / naturalW, containerH / naturalH);
    const renderedW = naturalW * scale;
    const renderedH = naturalH * scale;

    setImgRect({
      left: (containerW - renderedW) / 2,
      top: (containerH - renderedH) / 2,
      width: renderedW,
      height: renderedH,
    });
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new ResizeObserver(computeImgRect);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-xl aspect-video">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={image}
        alt="Patient"
        onLoad={computeImgRect}
        className="w-full h-full object-contain"
      />

      {imgRect &&
        zones.map((zone) => (
          <DroppableZone
            key={zone.id}
            id={zone.id}
            left={imgRect.left + (zone.position.x / 100) * imgRect.width}
            top={imgRect.top + (zone.position.y / 100) * imgRect.height}
            activeZone={activeZone}
          />
        ))}
    </div>
  );
}
