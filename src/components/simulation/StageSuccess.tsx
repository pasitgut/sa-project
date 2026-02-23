import { SimulationScenario } from "@/types";
import { FileText, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function StageSuccess({
  scenario,
}: {
  scenario: SimulationScenario;
}) {
  return (
    // เพิ่ม min-h-[80vh] หรือ min-h-[calc(100vh-100px)] เพื่อให้หน้าจอสูงพอที่จะดันรูปลงไปข้างล่างได้
    <div className="flex flex-col items-center pt-10 px-4 text-center animate-in fade-in zoom-in duration-500 w-full min-h-[80vh] overflow-hidden">
      {/* ส่วนข้อความ */}
      <div className="flex flex-col items-center w-full max-w-3xl mt-4 sm:mt-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#2D8CBA] mb-8">
          ยินดีด้วยคุณผ่านการทดสอบแล้ว !!
        </h1>

        {/* ส่วนปุ่มกด - ปรับไม่ให้ยาวเต็มจอ */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
          <Link href="/post-test">
            <button className="bg-[#2D8CBA] hover:bg-[#24769c] text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-auto min-w-[200px]">
              Post-test <FileText size={20} />
            </button>
          </Link>
          <Link href="/">
            <button className="bg-gray-400 hover:bg-gray-500 text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 transition-colors w-full sm:w-auto min-w-[200px]">
              กลับหน้าหลัก <Home size={20} />
            </button>
          </Link>
        </div>
      </div>

      {/* ส่วนรูปภาพ - ใช้ mt-auto เพื่อดันให้ลงไปชิดขอบล่างสุด */}
      <div className="relative w-full max-w-4xl flex items-end justify-center mt-auto pt-10">
        {/* ใช้ items-end เพื่อให้ฐานรูปภาพทั้งสองฝั่งเท่ากัน */}
        <div className="flex flex-row items-end justify-center gap-2 sm:gap-6 md:gap-10 w-full">
          <div className="w-1/2 flex justify-end">
            <Image
              src={scenario.images.success}
              alt="Patient Recovered"
              className="w-full max-w-[220px] sm:max-w-[300px] lg:max-w-[400px] h-auto object-contain object-bottom"
              width={1000}
              height={1000}
              priority
            />
          </div>

          <div className="w-1/2 flex justify-start">
            <Image
              src="/assets/home-2.png"
              alt="Nurse"
              className="w-full max-w-[220px] sm:max-w-[300px] lg:max-w-[400px] h-auto object-contain object-bottom"
              width={1000}
              height={1000}
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
