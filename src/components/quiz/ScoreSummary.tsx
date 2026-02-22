import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

interface ScoreSummaryProps {
  score: number;
  totalQuestions: number;
  type: string;
}

const ScoreSummary: React.FC<ScoreSummaryProps> = ({
  score,
  totalQuestions,
  type,
}) => {
  const router = useRouter();
  const { profile } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center mt-20 px-4">
      <div className="bg-white p-10 rounded-2xl shadow-lg text-center max-w-md w-full">
        <h2 className="text-3xl font-bold text-[#1E74BC] mb-2">สรุปผลคะแนน</h2>
        <p className="text-gray-500 mb-6">คุณทำแบบทดสอบเสร็จสิ้นแล้ว</p>

        <div className="text-6xl font-extrabold text-[#2B79C2] mb-8">
          {score}{" "}
          <span className="text-2xl text-gray-400 font-medium">
            / {totalQuestions}
          </span>
        </div>

        {/* ปุ่ม 2 ปุ่มอยู่ด้านข้างกัน */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => router.replace("/")}
            className="flex-1 py-3 bg-[#1E74BC] text-white rounded-xl font-bold text-lg hover:bg-[#165a96] transition-all shadow-md hover:shadow-lg"
          >
            กลับหน้าหลัก
          </button>

          {!profile?.surveyCompleted && type === "posttest" && (
            <button
              onClick={() => router.push("/survey")}
              className="flex-1 py-3 bg-linear-to-r from-green-400 to-green-500 text-white rounded-xl font-bold  hover:scale-105 transition-all shadow-md hover:shadow-lg"
            >
              ทำแบบประเมินเพื่อรับเกียรติบัตร
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoreSummary;
