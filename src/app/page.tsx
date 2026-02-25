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
        <main className="container mx-auto flex flex-col flex-1 px-6 lg:px-12 py-10 mt-15 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
              {/* Header Section */}
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl text-gray-800 font-bold leading-tight">
  
  {/* ส่วนที่ 1: How to use the */}
  {"How to use the".split("").map((char, index) => {
    // ถ้าเป็นช่องว่าง ให้คืนค่าเป็นช่องว่างปกติ เพื่อให้เบราว์เซอร์ตัดคำได้
    if (char === " ") return <span key={`line1-${index}`}>{" "}</span>;
    return (
      <span
        key={`line1-${index}`}
        className="playful-letter"
        style={{
          animationDelay: `${index * 0.04}s`,
        }}
      >
        {char}
      </span>
    );
  })}

  <br />

  {/* ส่วนที่ 2: Lung Sounds Tutor App */}
  <span className="text-[#008CC9] font-black tracking-wide md:whitespace-nowrap">
    {"Lung Sounds Tutor".split("").map((char, index) => {
      // ถ้าเป็นช่องว่าง ให้คืนค่าเป็นช่องว่างปกติเช่นกัน
      if (char === " ") return <span key={`line2-${index}`}>{" "}</span>;
      return (
        <span
          key={`line2-${index}`}
          className="playful-letter"
          style={{
            animationDelay: `${index * 0.04}s`,
          }}
        >
          {char}
        </span>
      );
    })}
  </span>
  
</h1>
                <p className="text-gray-500 text-sm lg:text-base">
                  ขั้นตอนการใช้งานเว็บไซต์เพื่อประสิทธิภาพการเรียนรู้สูงสุด
                </p>
              </div>
              <div className="space-y-5 text-left max-w-xl mx-auto lg:mx-0">
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">Pre-test</h3>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                      ประเมินความรู้เดิมเกี่ยวกับการจำแนกเสียงปอด
                      เพื่อใช้เปรียบเทียบกับผลการเรียนรู้ในภายหลัง
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Learning Materials
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                      ทบทวนความรู้พื้นฐาน เสียงปกติ เสียงผิดปกติ
                      และตำแหน่งการฟัง พร้อมฟังตัวอย่างเสียงเพื่อสร้างความเข้าใจ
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
                      สามารถเลือกสถานการณ์ได้ 3 สถานการณ์
                      โดยแต่ละสถานการณ์จะจำลองการฟังเสียงปอดเสมือนจริงผ่านการลาก
                      stethoscope ฝึกวิเคราะห์เสียง
                      และเรียงลำดับความสำคัญทางการพยาบาล
                    </p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex gap-4 items-start">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 text-[#008CC9] border border-blue-200 flex items-center justify-center font-bold text-sm shadow-sm">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Post-test & Survey
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed mt-1">
                      ทำแบบทดสอบเพื่อประเมินผลความก้าวหน้าหลังการเรียน
                      และทำแบบประเมินความพึงพอใจการใช้งาน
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

                <Link
                  href="/simulation"
                  className={
                    !profile?.preTestCompleted ? "pointer-events-none" : ""
                  }
                >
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

                <Link
                  href="/post-test"
                  className={
                    !profile?.simulationCompleted ? "pointer-events-none" : ""
                  }
                >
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

            {/* <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative -mt-10 lg:-mt-7">
              <div className="relative w-full max-w-[500px] sm:max-w-sm lg:max-w-md xl:max-w-lg mx-auto">
                <Image
                  src={"/assets/home-1.png"}
                  alt="Home Illustration 1"
                  className="w-full h-auto drop-shadow-xl scale-100 sm:scale-110 lg:scale-125 relative z-0 lg:right-[5%]"
                  width={1000}
                  height={1000}
                />

                <Image
                  src={"/assets/b.png"}
                  alt="Decoration b"
                  className="absolute z-20 w-[15%] sm:w-[20%] h-auto drop-shadow-xl right-[85%] top-[53%] lg:right-[95%] lg:top-[45%]"
                  width={80}
                  height={200}
                />

                <Image
                  src={"/assets/i.png"}
                  alt="Decoration i"
                  className="absolute z-20 w-[10%] sm:w-[12%] h-auto drop-shadow-xl right-[80%] top-[30%] lg:right-[85%] lg:top-[20%]"
                  width={50}
                  height={200}
                />

                <Image
                  src={"/assets/l.png"}
                  alt="Decoration l"
                  className="absolute z-20 w-[20%] sm:w-[25%] h-auto drop-shadow-xl right-[55%] bottom-[0%] lg:right-[75%] lg:-bottom-[12%]"
                  width={100}
                  height={200}
                />

                <Image
                  src={"/assets/home-2.png"}
                  alt="Home Illustration 2"
                  className="absolute max-w-none w-[150%] sm:w-[190%] lg:w-[230%] h-auto drop-shadow-2xl -bottom-40 sm:-bottom-48 lg:-bottom-105 -right-4 sm:-right-30 lg:-right-42 z-10 translate-x-60 sm:translate-x-80 lg:translate-x-100"
                  width={2400}
                  height={2400}
                />
              </div>
            </div> */}

            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative -mt-10 lg:-mt-7">
  <div className="relative w-full max-w-[500px] sm:max-w-sm lg:max-w-md xl:max-w-lg mx-auto">
    
    {/* 1. รูปปอด (ห่อด้วย div ให้อนิเมชันทำงานแยกกับ scale ของ Tailwind) */}
    <div className="relative z-0 lg:right-[5%] scale-100 sm:scale-110 lg:scale-125 w-full">
      <div className="w-full animate-lungs">
        <Image
          src={"/assets/home-1.png"}
          alt="Home Illustration 1"
          className="w-full h-auto drop-shadow-xl"
          width={1000}
          height={1000}
        />
      </div>
    </div>

    {/* 2. ไอคอนตกแต่ง 1 */}
    <div className="absolute z-20 w-[15%] sm:w-[20%] right-[85%] top-[53%] lg:right-[95%] lg:top-[45%]">
      <div className="w-full animate-float-1">
        <Image
          src={"/assets/b.png"}
          alt="Decoration b"
          className="w-full h-auto drop-shadow-xl"
          width={80}
          height={200}
        />
      </div>
    </div>

    {/* 3. ไอคอนตกแต่ง 2 */}
    <div className="absolute z-20 w-[10%] sm:w-[12%] right-[80%] top-[30%] lg:right-[85%] lg:top-[20%]">
      <div className="w-full animate-float-2">
        <Image
          src={"/assets/i.png"}
          alt="Decoration i"
          className="w-full h-auto drop-shadow-xl"
          width={50}
          height={200}
        />
      </div>
    </div>

    {/* 4. ไอคอนตกแต่ง 3 */}
    <div className="absolute z-20 w-[20%] sm:w-[25%] right-[55%] bottom-[0%] lg:right-[75%] lg:-bottom-[15%]">
      <div className="w-full animate-float-3">
        <Image
          src={"/assets/l.png"}
          alt="Decoration l"
          className="w-full h-auto drop-shadow-xl"
          width={100}
          height={200}
        />
      </div>
    </div>

    {/* 5. คุณพยาบาล (แยก translate-x ของ Tailwind ออกจากอนิเมชัน) */}
    <div className="absolute z-10 w-[80%] sm:w-[80%] lg:w-[100%] max-w-none -bottom-18 sm:-bottom-40 lg:-bottom-50 right-40 sm:-right-40 lg:right-10 translate-x-50 sm:translate-x-50 lg:translate-x-50">
      <div className="w-full">
        <Image
          src={"/assets/home-2.png"}
          alt="Home Illustration 2"
          className="w-full h-auto drop-shadow-2xl"
          width={2400}
          height={2400}
        />
      </div>
    </div>

  </div>
</div>
          </div>
        </main>
        <Footer />
      </div>
    </ProtectedRoute>
  );
}
