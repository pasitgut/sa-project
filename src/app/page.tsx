"use client";

import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import Footer from "@/components/Footer";
export default function LungSoundLanding() {
  const router = useRouter();
  const { user, loading, profile, refreshProfile } = useAuth();

  useEffect(() => {
    if (!loading && user && profile) {
      if (!profile.year) {
        router.push("/year-select");
        return;
      }
    }
    refreshProfile();
  }, [user, profile, loading, router]);

  return (
    <ProtectedRoute>
      <div
        className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden font-sans bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-10"></div>
        <Navbar />
        <main className="container mx-auto flex flex-col flex-1 px-6 lg:px-12 py-10  relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            {/* <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
              <h1 className="text-4xl lg:text-6xl text-[#008CC9]">
                How to use the <br />
                <span className="text-[#008CC9] font-black">
                  Lung Sound Learn App
                </span>
              </h1>

              <p className="text-gray-600 leading-relaxed text-sm lg:text-base max-w-xl mx-auto lg:mx-0">
                การใช้งานเว็บไซต์จะเริ่มจากเมนู Pre-test เพื่อประเมินความรู้เดิมเกี่ยวกับการจำแนกเสียงปอด โดยคะแนนที่ได้จะสะท้อนระดับความเข้าใจก่อนการฝึก และสามารถนำไปใช้เปรียบเทียบกับผลหลังเรียนได้ 
หลังทำ Pre-test เสร็จเรียบร้อยผู้ใช้สามารถเริ่มจากเมนู Learning materials เพื่อทบทวนความรู้พื้นฐานเกี่ยวกับเสียงปอด ทั้งเสียงปกติ เสียงผิดปกติ และตำแหน่งที่ใช้ในการฟังเสียงปอด ภายในส่วนนี้ผู้เรียนสามารถอ่านคำอธิบายควบคู่กับการฟังตัวอย่างเสียง เพื่อทำความเข้าใจลักษณะเฉพาะของเสียงแต่ละชนิด ซึ่งช่วยสร้างพื้นฐานความรู้ที่จำเป็นก่อนการฝึกปฏิบัติ 
ขั้นตอนถัดไปคือเมนู Simulation โดยผู้ใช้งานสามารถอ่านรายละเอียดของสถานการณ์ก่อนตัดสินใจเลือกสถานการณ์ใดสถานการณ์นึง เพื่อเก็บคะแนนประเมินผลในรอบแรก โดยสถานการณ์จะจำลองการฟังเสียงปอดเสมือนจริง (โดยให้ผู้ใช้งานสามารถฟังเสียงโดยการลาก Stethoscope วางไว้ในตำแหน่งของปอด) ผู้เรียนจะได้ฟังเสียง จากนั้นตอบคำถามตามเสียงที่ได้ยิน รวมถึงเรียงลำดับความสำคัญทางการพยาบาลให้ถูก การจำลองสถานการณ์ลักษณะนี้ช่วยเพิ่มความแม่นยำในการแยกเสียงปอดและการทำกิจกรรมทางการพยาบาลมากขึ้น 
เมื่อสิ้นสุดการทำ Simulation ผู้ใช้จะต้องทำแบบทดสอบหลังเรียนในเมนู Post-test เพื่อประเมินผลหลังการเรียน หลังจากทำ Post-test ผู้ใช้งานต้องประเมินความพึงพอใจของการใช้เว็บไซต์ 
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <Link href="/pre-test">
                  <button className="cursor-pointer px-6 py-2 rounded-full bg-white border-2 border-[#008CC9] text-[#008CC9] font-medium hover:bg-slate-50 transition shadow-sm min-w-40">
                    Pre-test
                  </button>
                </Link>
                <Link href="/learning">
                  <button className="px-6 py-2 rounded-full font-medium transition shadow-md min-w-30 bg-[#008CC9] hover:bg-[#007bb5] text-white cursor-pointer">
                    Learning materials
                  </button>
                </Link>
                <Link href="/simulation">
                  <button
                    disabled={!profile?.preTestCompleted}
                    className={`
                        px-6 py-2 rounded-full font-medium transition shadow-md min-w-30
                        ${
                          !profile?.preTestCompleted
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed opacity-60"
                            : " bg-[#008CC9] hover:bg-[#007bb5] text-white cursor-pointer"
                        }
                        `}
                  >
                    Simulation
                  </button>
                </Link>

                <Link href="/post-test">
                  <button
                    disabled={!profile?.simulationCompleted}
                    className={`
                        px-6 py-2 rounded-full font-medium transition shadow-md min-w-30
                        ${
                          !profile?.simulationCompleted
                            ? "bg-gray-300 text-gray-500 cursor-not-allowed opacity-60"
                            : " bg-[#008CC9] hover:bg-[#007bb5] text-white cursor-pointer"
                        }
                        `}
                  >
                    Post-test
                  </button>
                </Link>
              </div>
            </div> */}

            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
  {/* Header Section */}
  <div className="space-y-3">
    <h1 className="text-4xl lg:text-5xl text-gray-800 font-bold leading-tight">
      How to use the <br />
      <span className="text-[#008CC9] font-black tracking-wide">
        Lung Sounds Tutor App
      </span>
    </h1>
    <p className="text-gray-500 text-sm lg:text-base">
      ขั้นตอนการใช้งานเว็บไซต์เพื่อประสิทธิภาพการเรียนรู้สูงสุด
    </p>
  </div>

  {/* Steps Section - แตกข้อความยาวๆ ออกเป็น 4 ขั้นตอน */}
  <div className="space-y-5 text-left max-w-xl mx-auto lg:mx-0">
    {/* Step 1 */}
    <div className="flex gap-4 items-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
        1
      </div>
      <div>
        <h3 className="font-semibold text-gray-800">Pre-test</h3>
        <p className="text-sm text-gray-600 leading-relaxed mt-1">
          ประเมินความรู้เดิมเกี่ยวกับการจำแนกเสียงปอด เพื่อใช้เปรียบเทียบกับผลการเรียนรู้ในภายหลัง
        </p>
      </div>
    </div>

    {/* Step 2 */}
    <div className="flex gap-4 items-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
        2
      </div>
      <div>
        <h3 className="font-semibold text-gray-800">Learning Materials</h3>
        <p className="text-sm text-gray-600 leading-relaxed mt-1">
          ทบทวนความรู้พื้นฐาน เสียงปกติ เสียงผิดปกติ และตำแหน่งการฟัง พร้อมฟังตัวอย่างเสียงเพื่อสร้างความเข้าใจ
        </p>
      </div>
    </div>

    {/* Step 3 */}
    <div className="flex gap-4 items-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
        3
      </div>
      <div>
        <h3 className="font-semibold text-gray-800">Simulation</h3>
        <p className="text-sm text-gray-600 leading-relaxed mt-1">
          สามารถเลือกสถานการณ์ได้ 3 สถานการณ์ โดยแต่ละสถานการณ์จะจำลองการฟังเสียงปอดเสมือนจริงผ่านการลาก stethoscope ฝึกวิเคราะห์เสียง และเรียงลำดับความสำคัญทางการพยาบาล
        </p>
      </div>
    </div>

    {/* Step 4 */}
    <div className="flex gap-4 items-start">
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
        4
      </div>
      <div>
        <h3 className="font-semibold text-gray-800">Post-test & Survey</h3>
        <p className="text-sm text-gray-600 leading-relaxed mt-1">
          ทำแบบทดสอบเพื่อประเมินผลความก้าวหน้าหลังการเรียน และทำแบบประเมินความพึงพอใจการใช้งาน
        </p>
      </div>
    </div>
  </div>

  {/* Action Buttons Section */}
  <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4">
    <Link href="/pre-test">
      <button className="px-6 py-2.5 rounded-full bg-white border-2 border-[#008CC9] text-[#008CC9] font-medium hover:bg-blue-50 hover:shadow-md transition-all min-w-[140px]">
        Pre-test
      </button>
    </Link>

    <Link href="/learning">
      <button className="px-6 py-2.5 rounded-full bg-[#008CC9] text-white font-medium hover:bg-[#007bb5] hover:shadow-md transition-all min-w-[140px]">
        Learning Materials
      </button>
    </Link>

    <Link href="/simulation" className={!profile?.preTestCompleted ? "pointer-events-none" : ""}>
      <button
        disabled={!profile?.preTestCompleted}
        className={`px-6 py-2.5 rounded-full font-medium transition-all min-w-[140px] ${
          !profile?.preTestCompleted
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-[#008CC9] text-white hover:bg-[#007bb5] hover:shadow-md cursor-pointer"
        }`}
      >
        Simulation
      </button>
    </Link>

    <Link href="/post-test" className={!profile?.simulationCompleted ? "pointer-events-none" : ""}>
      <button
        disabled={!profile?.simulationCompleted}
        className={`px-6 py-2.5 rounded-full font-medium transition-all min-w-[140px] ${
          !profile?.simulationCompleted
            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
            : "bg-[#008CC9] text-white hover:bg-[#007bb5] hover:shadow-md cursor-pointer"
        }`}
      >
        Post-test
      </button>
    </Link>
  </div>
</div>
            

            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative -mt-10 lg:-mt-7">
                          <div className="relative w-full max-w-[280px] sm:max-w-sm lg:max-w-md xl:max-w-lg mx-auto">
                            <Image
                              src={"/assets/home-1.png"}
                              alt="Home Illustration 1"
                              className="w-full h-auto drop-shadow-xl scale-100 sm:scale-110 lg:scale-125 relative z-0"
                              width={1000}
                              height={1000}
                            />
            
                            
                            <Image
                              src={"/assets/b.png"}
                              alt="Decoration b"
                              className="absolute z-20 w-[15%] sm:w-[20%] h-auto drop-shadow-xl right-[45%] top-[60%] lg:right-[40%] lg:top-[56%]"
                              width={80}
                              height={200}
                            />
            
                            <Image
                              src={"/assets/i.png"}
                              alt="Decoration i"
                              className="absolute z-20 w-[10%] sm:w-[12%] h-auto drop-shadow-xl right-[80%] top-[30%] lg:right-[80%] lg:top-[20%]"
                              width={50}
                              height={200}
                            />
            
                            <Image
                              src={"/assets/l.png"}
                              alt="Decoration l"
                              className="absolute z-20 w-[20%] sm:w-[25%] h-auto drop-shadow-xl right-[55%] -bottom-[5%] lg:right-[60%] lg:-bottom-[10%]"
                              width={100}
                              height={200}
                            />
            
                            
                            <Image
                              src={"/assets/home-2.png"}
                              alt="Home Illustration 2"
                              className="absolute -bottom-15 sm:-bottom-12 lg:-bottom-32 -right-5 w-[70%] sm:w-[75%] h-auto drop-shadow-2xl translate-x-4 sm:translate-x-10 lg:translate-x-20 z-10"
                              width={1000}
                              height={1000}
                            />
                          </div>
                        </div>

            
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
