"use client";

import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import Footer from "@/components/Footer"

export default function AboutUs() {
  return (
    <ProtectedRoute>
      <div
        className="min-h-screen bg-slate-50 relative overflow-hidden font-sans bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-10"></div>

        <Navbar />

        <div className="w-full h-50 relative z-10 bg-white/30 border-b border-white/50">
          <Image
            src={"/assets/logo.png"}
            alt="Logo Banner"
            className="w-full h-auto max-h-[250px] lg:max-h-[300px] object-contain object-center drop-shadow-md py-4"
            width={1920}
            height={400}
            priority
          />
        </div>

        <main className="container mx-auto px-6 lg:px-12 py-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* ฝั่งซ้าย: เนื้อหา Text */}
            <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
              <h2 className="text-3xl lg:text-4xl text-[#008CC9] font-medium">
                About Our Project
              </h2>
              <h1 className="text-4xl lg:text-5xl text-[#008CC9]">
                <span className="font-black">Lung Sound Learn</span> App
              </h1>

              <p className="text-gray-600 leading-relaxed text-sm lg:text-base max-w-xl mx-auto lg:mx-0">
                แอปพลิเคชัน{" "}
                <strong className="text-[#008CC9]">Lung Sound Learn</strong>{" "}
                ถูกพัฒนาขึ้นมาเพื่อเป็นเครื่องมือช่วยสนับสนุนการเรียนรู้ทางการแพทย์
                โดยเฉพาะสำหรับนักศึกษาพยาบาลและนักศึกษาแพทย์
                ในการฝึกฟังและวิเคราะห์เสียงปอด (Lung Sounds) ชนิดต่างๆ
              </p>

              <p className="text-gray-600 leading-relaxed text-sm lg:text-base max-w-xl mx-auto lg:mx-0">
                พวกเรามุ่งหวังที่จะสร้างสื่อการเรียนรู้ที่เข้าถึงง่าย
                จำลองสถานการณ์ได้เสมือนจริง
                และมีแบบทดสอบที่ช่วยประเมินความเข้าใจ
                เพื่อยกระดับความแม่นยำในการวินิจฉัยโรคเบื้องต้นของผู้ใช้งาน
              </p>

              {/* ส่วนของ Icons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-sm border border-blue-50 w-32 hover:shadow-md transition">
                  <div className="w-12 h-12 mb-2 flex items-center justify-center relative">
                    <Image src="/assets/icon-learn.png" alt="Learn Icon" fill className="object-contain" />
                  </div>
                  <span className="text-sm font-medium text-[#008CC9]">Learn</span>
                </div>

                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-sm border border-blue-50 w-32 hover:shadow-md transition">
                  <div className="w-12 h-12 mb-2 flex items-center justify-center relative">
                    <Image src="/assets/home-2.png" alt="Simulate Icon" fill className="object-contain" />
                  </div>
                  <span className="text-sm font-medium text-[#008CC9]">Simulate</span>
                </div>

                <div className="flex flex-col items-center justify-center p-4 bg-white rounded-2xl shadow-sm border border-blue-50 w-32 hover:shadow-md transition">
                  <div className="w-12 h-12 mb-2 flex items-center justify-center relative">
                    <Image src="/assets/icon-evaluate.png" alt="Evaluate Icon" fill className="object-contain" />
                  </div>
                  <span className="text-sm font-medium text-[#008CC9]">Evaluate</span>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 flex justify-center lg:justify-end relative mt-16 lg:mt-0">
              <div className="relative w-full max-w-md lg:max-w-lg flex justify-center items-center">
                
                <Image
                  src={"/assets/home-1.png"}
                  alt="Home Illustration 1"
                  className="w-full h-auto drop-shadow-xl scale-125 relative z-0"
                  width={1000}
                  height={1000}
                />

                <Image
                  src={"/assets/b.png"}
                  alt="Home Illustration 1"
                  className="w-full h-auto drop-shadow-xl scale-125 right-150 relative z-20"
                  width={80}
                  height={200}
                />
                
                <Image
                  src={"/assets/i.png"}
                  alt="Home Illustration 1"
                  className="w-full h-auto drop-shadow-xl scale-125 right-150 -top-50 relative z-20"
                  width={50}
                  height={200}
                />

                <Image
                  src={"/assets/l.png"}
                  alt="Home Illustration 1"
                  className="w-full h-auto drop-shadow-xl scale-125 right-185 -bottom-50 relative z-20"
                  width={100}
                  height={200}
                />

                <Image
                  src={"/assets/home-2.png"}
                  alt="Home Illustration 2"
                  className="w-2/3 sm:w-3/4 h-auto drop-shadow-2xl absolute -bottom-18 right-0 translate-x-12 lg:translate-x-20 z-10"
                  width={1000}
                  height={1000}
                />
                
              </div>
            </div>
          </div>
        </main>
        <Footer/>
      </div>
    </ProtectedRoute>
  );
}


