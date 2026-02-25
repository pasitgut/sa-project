"use client";

import Navbar from "@/components/layout/Navbar";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import InfoPanel from "@/components/learning/InfoPanel";
import LungModel from "@/components/learning/LungModel";
import SoundMenu from "@/components/learning/SoundMenu";
import { soundList } from "@/data/learning";
import { useAuth } from "@/hooks/useAuth";
import { useLearning } from "@/hooks/useLearning";
import { User } from "lucide-react";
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
        router.push("/pre-test");
        return;
      }
    };
    init();
  }, [profile, router]);

  return (
    <ProtectedRoute>
      <div
        className="h-dvh lg:min-h-screen w-full bg-cover bg-center bg-no-repeat lg:bg-fixed relative overflow-hidden font-sans flex flex-col bg-[#F4F9FC]"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-blue-100 to-transparent"></div>

        {/* Navbar */}
        <div className="relative z-20 flex-shrink-0 lg:block">
          <Navbar />
        </div>

        {/* Main Content Container 
            -> เพิ่ม px-4 สำหรับมือถือ, md:px-12 สำหรับ iPad เพื่อเว้นขอบซ้ายขวา, lg:px-8 สำหรับ Desktop
        */}
        <div className="relative z-10 w-full flex-1 flex flex-col overflow-hidden mx-auto px-4 md:px-12 lg:px-8 lg:grid lg:grid-cols-12 lg:gap-8 mt-15 lg:items-start lg:mt-25">
          {/* === [Mobile/iPad Only] Header === */}
          <div className="lg:hidden flex justify-center items-center pt-4 pb-1 z-20 flex-shrink-0">
            <h1 className="text-xl md:text-2xl font-bold text-[#2D8CBA] flex items-center gap-2">
              Learning materials
            </h1>
          </div>

          {/* === ศูนย์กลาง: โมเดล 3D === */}
          <div className="order-1 lg:order-2 lg:col-span-5 w-full h-[35vh] md:h-[45vh] lg:h-[calc(100vh-160px)] flex items-center justify-center flex-shrink-0 relative z-10">
            <LungModel
              modelPath={
                currentModel === "inside"
                  ? `/models/inside.glb`
                  : `/models/outside.glb`
              }
            />
          </div>

          {/* === [Mobile/iPad Only] Legend & Switch === */}
          <div className="lg:hidden order-2 flex-shrink-0 pb-2 -mt-2 md:mt-0 pt-0 w-full flex items-center justify-center gap-3 md:gap-6 z-20">
            <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-[10px] sm:text-xs md:text-sm font-bold w-auto">
              <div className="flex items-center gap-1.5 text-[#D32F2F] ">
                <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#D32F2F]"></span>{" "}
                Trachea
              </div>
              <div className="flex items-center gap-1.5 text-[#C2185B] ">
                <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#C2185B] "></span>{" "}
                Upper lobe
              </div>
              <div className="flex items-center gap-1.5 text-[#2D8CBA] ">
                <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#2D8CBA] "></span>{" "}
                Middle lobe
              </div>
              <div className="flex items-center gap-1.5 text-[#FBC02D]">
                <span className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-[#FBC02D]"></span>{" "}
                Lower lobe
              </div>
            </div>

            <button
              onClick={handleSwitchModel}
              className="pl-3 md:pl-5 border-l border-gray-300 hover:scale-110 transition-transform flex items-center justify-center"
            >
              Change mode
              <img
                src="/assets/standing-human-body-silhouette.png"
                alt="Switch Model"
                className="h-7 w-7 md:h-9 md:w-9 object-contain"
              />
            </button>
            {/* <button
              onClick={handleSwitchModel}
              className="text-[#004e64] pl-3 md:pl-5 border-l border-gray-300 hover:scale-110 transition-transform"
            >
              <User className="h-7 w-7 md:h-9 md:w-9" />
            </button> */}
          </div>

          {/* === แถบด้านล่าง === */}
          {/* เอา px-4 ออกจากตรงนี้ เพราะย้ายไปใส่ที่ Container หลัก (ป้องกันขอบเบิ้ล) และเพิ่ม md:gap-4 ให้ iPad */}
          <div className="order-3 lg:contents flex-1 min-h-0 w-full relative z-20 flex flex-row pb-6 md:pb-8 gap-2 md:gap-6 lg:p-0 items-stretch bg-transparent">
            {/* ซ้าย: Sound Menu 
                          - ปรับ md:w-auto เพื่อให้กว้างตามตัว Component SoundMenu ด้านบน
                          - ใช้ lg:col-span-3 เหมือนเดิมสำหรับ Desktop Grid
                      */}
            <div className="w-[45%] md:w-auto lg:w-full lg:order-1 lg:col-span-3 flex flex-col h-full lg:h-[calc(100vh-160px)] overflow-y-auto lg:overflow-visible scrollbar-none pb-2 pr-2 lg:pr-0 lg:justify-center flex-shrink-0">
              <SoundMenu
                items={soundList}
                activeItem={activeSound}
                onSelect={setActiveSound}
              />
            </div>

            {/* ขวา: Info Panel 
                          - ใน iPad (md) ใช้ flex-1 เพื่อให้ขยายพื้นที่กินส่วนที่เหลือจากเมนู
                      */}
            <div className="flex-1 lg:w-full lg:order-3 lg:col-span-4 flex flex-col h-full lg:h-[calc(100vh-160px)] overflow-hidden lg:justify-center lg:pb-10 flex-shrink-0">
              <InfoPanel
                activeSound={activeSound}
                switchModel={handleSwitchModel}
              />
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
