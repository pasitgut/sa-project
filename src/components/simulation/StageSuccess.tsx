import { SimulationScenario } from "@/types";
import { FileText, Home } from "lucide-react";
import Link from "next/link";

export default function StageSuccess() {
  return (
    <div className="flex flex-col items-center justify-center pt-10 text-center animate-in fade-in zoom-in duration-500">
      <h1 className="text-3xl md:text-4xl font-extrabold text-[#2D8CBA] mb-8">
        ยินดีด้วยคุณผ่านการทดสอบแล้ว !!
      </h1>

      <div className="flex gap-4 mb-12">
        <Link href="/post-test">
          <button className="bg-[#2D8CBA] hover:bg-[#24769c] text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center gap-2">
            Post-test <FileText size={20} />
          </button>
        </Link>
        <Link href="/">
          <button className="bg-gray-400 hover:bg-gray-500 text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center gap-2">
            กลับหน้าหลัก <Home size={20} />
          </button>
        </Link>
      </div>

      <div className="relative w-full max-w-3xl flex items-end justify-center">
        {/* Patient + Nurse Illustration */}
        <div className="flex items-end gap-4">
          <img
            src="/images/patient-oxygen.png"
            alt="Patient Recovered"
            className="h-64 object-contain"
          />
          <img
            src="/images/nurse-happy.png"
            alt="Nurse"
            className="h-72 object-contain"
          />
        </div>
      </div>
    </div>
  );
}
