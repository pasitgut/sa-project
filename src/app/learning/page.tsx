"use client";

import Navbar from "@/components/layout/Navbar";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import InfoPanel from "@/components/learning/InfoPanel";
import LungModel from "@/components/learning/LungModel";
import SoundMenu from "@/components/learning/SoundMenu";
import { soundList } from "@/data/learning";
import { useAuth } from "@/hooks/useAuth";
import { useLearning } from "@/hooks/useLearning";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LearningMediaPage() {
  const { activeSound, setActiveSound, handleSwitchModel, currentModel } =
    useLearning(soundList);

  const router = useRouter();
  const { profile } = useAuth();

  useEffect(() => {
    if (!profile) return;
    const init = async () => {
      if (!profile?.preTestCompleted) {
        router.push("/");
        return;
      }
    };
    init();
  }, [profile, router]);

  return (
    <ProtectedRoute>
      <div
        className="h-[100dvh] lg:min-h-screen w-full bg-cover bg-center bg-no-repeat lg:bg-fixed relative overflow-hidden font-sans flex flex-col"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-blue-100 to-transparent"></div>

        {/* Navbar */}
        <div className="relative z-20 flex-shrink-0">
          <Navbar />
        </div>

        {/* Main Container - เพิ่ม overflow-hidden เพื่อล็อกไม่ให้จอทะลัก */}
        <div className="relative z-10 w-full flex-1 overflow-hidden flex flex-col lg:grid lg:grid-cols-12 lg:gap-8 lg:container lg:mx-auto lg:max-w-7xl lg:px-8 lg:items-start lg:mt-8 lg:overflow-visible">
          {/* === ศูนย์กลาง: โมเดล 3D === */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full h-[40vh] lg:h-[calc(100vh-160px)] flex items-center justify-center flex-shrink-0 relative z-10">
            <LungModel
              modelPath={
                currentModel === "inside"
                  ? `/models/inside.glb`
                  : `/models/outside.glb`
              }
            />
          </div>

          {/* === แถบด้านล่าง (Mobile Bottom Sheet) === */}
          {/* หัวใจสำคัญคือ min-h-0 ที่บอกให้ flex ยอมให้เกิด scroll */}
          <div className="order-2 lg:contents flex-1 min-h-0 w-full relative z-20 flex flex-col bg-white/85 backdrop-blur-xl lg:bg-transparent lg:backdrop-blur-none rounded-t-3xl lg:rounded-none shadow-[0_-15px_40px_rgba(0,0,0,0.15)] lg:shadow-none">
            {/* พื้นที่สำหรับ Scroll */}
            <div className="flex-1 overflow-y-auto w-full px-5 pt-3 pb-8 lg:p-0 lg:contents lg:overflow-visible">
              {/* ขีดลาก (Drag Handle) ให้เป็น sticky จะได้อยู่ข้างบนตลอดเวลาเลื่อน */}
              <div className="flex lg:hidden justify-center w-full mb-5 flex-shrink-0 sticky top-0 z-30 pt-2 pb-1 bg-white/0">
                <div className="w-12 h-1.5 bg-gray-400/60 rounded-full"></div>
              </div>

              {/* ซ้าย: Sound Menu */}
              <div className="lg:order-1 lg:col-span-3 w-full flex flex-col lg:justify-center lg:h-full mb-8 lg:mb-0 flex-shrink-0">
                <h3 className="lg:hidden text-sm font-bold text-[#2D8CBA] mb-3 uppercase tracking-wider pl-1">
                  เลือกเสียงฟัง
                </h3>
                <SoundMenu
                  items={soundList}
                  activeItem={activeSound}
                  onSelect={setActiveSound}
                />
              </div>

              {/* ขวา: Info Panel */}
              <div className="lg:order-3 lg:col-span-4 w-full flex flex-col lg:justify-center lg:h-full lg:pb-10 flex-shrink-0">
                <h3 className="lg:hidden text-sm font-bold text-[#2D8CBA] mb-3 uppercase tracking-wider border-t border-gray-200 pt-6 pl-1">
                  ข้อมูลประกอบ
                </h3>
                <InfoPanel
                  activeSound={activeSound}
                  switchModel={handleSwitchModel}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
