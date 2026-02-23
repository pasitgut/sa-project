"use client";

import Navbar from "@/components/layout/Navbar";
import Image from "next/image";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import Footer from "@/components/Footer";

export default function AboutUs() {
  return (
    <ProtectedRoute>
      <div
        className="min-h-screen bg-slate-50 relative overflow-hidden font-sans bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="absolute inset-0 pointer-events-none opacity-10"></div>

        <Navbar />

        {/* ปรับเอา h-50 ออกเพื่อให้ความสูงยืดหยุ่นตามเนื้อหา ไม่บีบรูปในมือถือ */}
        <div className="w-full relative z-10 bg-white/30 border-b border-white/50 py-4">
          <Image
            src={"/assets/logo.png"}
            alt="Logo Banner"
            className="w-full h-auto max-h-[150px] sm:max-h-[250px] lg:max-h-[300px] object-contain object-center drop-shadow-md"
            width={1920}
            height={400}
            priority
          />
        </div>

        <main className="container mx-auto px-6 lg:px-12 py-10 lg:py-16 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
            {/* ฝั่งซ้าย: เนื้อหา Text */}
            <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#008CC9] font-medium">
                About Our Project
              </h2>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#008CC9]">
                <span className="font-black">Lung Sound Learn</span> App
              </h1>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
                แอปพลิเคชัน{" "}
                <strong className="text-[#008CC9]">Lung Sound Learn</strong>{" "}
                ถูกพัฒนาขึ้นมาเพื่อเป็นเครื่องมือช่วยสนับสนุนการเรียนรู้ทางการแพทย์
                โดยเฉพาะสำหรับนักศึกษาพยาบาลและนักศึกษาแพทย์
                ในการฝึกฟังและวิเคราะห์เสียงปอด (Lung Sounds) ชนิดต่างๆ
              </p>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base max-w-xl mx-auto lg:mx-0">
                พวกเรามุ่งหวังที่จะสร้างสื่อการเรียนรู้ที่เข้าถึงง่าย
                จำลองสถานการณ์ได้เสมือนจริง
                และมีแบบทดสอบที่ช่วยประเมินความเข้าใจ
                เพื่อยกระดับความแม่นยำในการวินิจฉัยโรคเบื้องต้นของผู้ใช้งาน
              </p>

              {/* ส่วนของ Icons - ปรับให้ยืดหยุ่นขึ้นในจอมือถือ */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 pt-4">
                <div className="flex flex-col items-center justify-center p-3 sm:p-4 bg-white rounded-2xl shadow-sm border border-blue-50 w-28 sm:w-32 hover:shadow-md transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 flex items-center justify-center relative">
                    <Image
                      src="/assets/icon-learn.png"
                      alt="Learn Icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#008CC9]">
                    Learn
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center p-3 sm:p-4 bg-white rounded-2xl shadow-sm border border-blue-50 w-28 sm:w-32 hover:shadow-md transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 flex items-center justify-center relative">
                    <Image
                      src="/assets/home-2.png" // ให้เช็ก src อีกทีว่าใช่รูป Icon มั๊ยครับ (ชื่อรูปเหมือนภาพหน้าโฮม)
                      alt="Simulate Icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#008CC9]">
                    Simulate
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center p-3 sm:p-4 bg-white rounded-2xl shadow-sm border border-blue-50 w-28 sm:w-32 hover:shadow-md transition">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 flex items-center justify-center relative">
                    <Image
                      src="/assets/icon-evaluate.png"
                      alt="Evaluate Icon"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span className="text-xs sm:text-sm font-medium text-[#008CC9]">
                    Evaluate
                  </span>
                </div>
              </div>
            </div>

            {/* ฝั่งขวา: รูปภาพประกอบ */}
            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-12 lg:mt-0">
              {/* ใช้ aspect ratio และ absolute position ควบคุมสัดส่วนแทนค่าคงที่ */}
              <div className="relative w-full max-w-[280px] sm:max-w-sm lg:max-w-md xl:max-w-lg mx-auto">
                {/* รูปหลัก Base */}
                <Image
                  src={"/assets/home-1.png"}
                  alt="Home Illustration 1"
                  className="w-full h-auto drop-shadow-xl scale-100 sm:scale-110 lg:scale-125 relative z-0"
                  width={1000}
                  height={1000}
                />

                {/* Elements ลอยตัว (b, i, l) เปลี่ยนมาใช้ absolute + % เพื่อให้ย่อขยายตามจอ */}
                <Image
                  src={"/assets/b.png"}
                  alt="Decoration b"
                  className="absolute z-20 w-[15%] sm:w-[20%] h-auto drop-shadow-xl right-[40%] top-[20%] lg:right-[45%] lg:top-[25%]"
                  width={80}
                  height={200}
                />

                <Image
                  src={"/assets/i.png"}
                  alt="Decoration i"
                  className="absolute z-20 w-[10%] sm:w-[12%] h-auto drop-shadow-xl right-[30%] -top-[5%] lg:right-[35%] lg:-top-[10%]"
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

                {/* รูปซ้อน (home-2) */}
                <Image
                  src={"/assets/home-2.png"}
                  alt="Home Illustration 2"
                  className="absolute -bottom-8 sm:-bottom-12 lg:-bottom-16 right-0 w-[70%] sm:w-[75%] h-auto drop-shadow-2xl translate-x-4 sm:translate-x-10 lg:translate-x-20 z-10"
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
