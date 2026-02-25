"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import Navbar from "@/components/layout/Navbar";
import { saveSurveyResult } from "@/lib/firebase/firestore";
import { generateCertificate } from "@/lib/generateCertificate";

const confidenceQuestions = [
  "จัดท่าผู้ป่วยเพื่อฟังเสียงปอด",
  "ระบุตำแหน่งการฟังเสียงปอดแต่ละตำแหน่งได้อย่างถูกต้อง",
  "แยกแยะเสียงปอดปกติกับเสียงผิดปกติ",
  "ตัดสินใจในการให้การพยาบาลจากผลการฟังเสียงปอด",
  "รายงานผลการฟังเสียงปอดอย่างถูกต้อง",
];

const satisfactionQuestions = [
  "เนื้อหามีความสอดคล้องกับวัตถุประสงค์",
  "เนื้อหามีความเหมาะสมกับระดับผู้เรียน",
  "เนื้อหามีความถูกต้อง กระชับ ชัดเจน ครอบคลุม และเข้าใจง่าย",
  "เนื้อหามีความน่าสนใจ และกระตุ้นการเรียนรู้",
  "ลำดับเนื้อหาและแบบฝึกได้เหมาะสม",
  "การใช้งานเว็บไซต์เกมสะดวก และง่ายต่อการเรียนรู้ และสามารถนำไปใช้ประโยชน์ได้",
  "ภาพกราฟฟิกที่ใช้มีความน่าสนใจ เข้าใจง่าย",
  "ออกแบบหน้าจอเหมาะสม ง่ายต่อใช้ สัดส่วนเหมาะสมสวยงาม",
  "ขนาดตัวอักษร ชัดเจน สวยงาม อ่านง่ายเหมาะสมกับผู้เรียน",
  "ท่านมีความพึงพอใจในภาพรวมต่อเว็บไซต์เกม Lung Sounds Tutor อยู่ในระดับใด",
];

export default function SurveyPage() {
  const router = useRouter();
  const { user, profile } = useAuth();

  useEffect(() => {
    if (!user || !profile) return;

    if (!profile.postTestCompleted) {
      router.replace("/");
      return;
    }

    if (profile.surveyCompleted) {
      router.replace("/");
      return;
    }
  }, [user, profile, router]);

  const [isSaving, setIsSaving] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isGeneratingCert, setIsGeneratingCert] = useState(false);
  // เก็บสถานะคำตอบ
  const [confidenceRatings, setConfidenceRatings] = useState<number[]>(
    new Array(5).fill(0),
  );
  const [satisfactionRatings, setSatisfactionRatings] = useState<number[]>(
    new Array(10).fill(0),
  );
  const [comment, setComment] = useState("");

  const handleRating = (
    section: "conf" | "sat",
    index: number,
    value: number,
  ) => {
    if (section === "conf") {
      const newRatings = [...confidenceRatings];
      newRatings[index] = value;
      setConfidenceRatings(newRatings);
    } else {
      const newRatings = [...satisfactionRatings];
      newRatings[index] = value;
      setSatisfactionRatings(newRatings);
    }
  };

  const handleSubmit = async () => {
    if (confidenceRatings.includes(0) || satisfactionRatings.includes(0)) {
      alert("กรุณาตอบแบบสอบถามให้ครบทุกข้อครับ");
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        confidence: confidenceRatings,
        satisfaction: satisfactionRatings,
        comment: comment,
      };

      // บันทึกลง Firebase
      if (profile?.uid) {
        await saveSurveyResult(profile.uid, payload);
        setIsCompleted(true);
      }
    } catch (error) {
      console.error("Error saving survey:", error);
      alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    } finally {
      setIsSaving(false);
    }
  };

  const handleGenerateCertificate = async () => {
    if (!user) return;
    setIsGeneratingCert(true);

    const formattedDate = profile?.certificatedAt
      ? profile.certificatedAt.toDate().toLocaleDateString("th-TH", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : new Date().toLocaleDateString("th-TH", {
          year: "numeric",
          month: "long",
          day: "numeric",
        });

    try {
      await generateCertificate({
        recipientName: user.displayName ?? "",
        dateText: formattedDate,
        backgroundSrc: "/images/certificate-template.png",
      });
    } catch (error) {
      console.error("Error generating certificate:", error);
    } finally {
      setIsGeneratingCert(false);
    }
  };

  if (isCompleted) {
    return (
      <ProtectedRoute>
        <div
          className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed py-12 px-4"
          style={{ backgroundImage: "url('/assets/background.png')" }}
        >
          <Navbar />
          <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-white">
            <div className="bg-white p-10 rounded-3xl shadow-xl text-center">
              <h2 className="text-2xl font-bold text-[#2D8CBA] mb-3">
                ส่งแบบประเมินเรียบร้อยแล้ว
              </h2>

              <p className="text-gray-500 mb-8">
                ขอบคุณสำหรับความคิดเห็นของคุณ
                <br />
                คุณสามารถดาวน์โหลดเกียรติบัตรได้ด้านล่าง
              </p>

              <button
                onClick={handleGenerateCertificate}
                disabled={isGeneratingCert}
                className="w-full bg-[#2D8CBA] text-white py-4 rounded-2xl text-lg font-bold shadow-lg hover:scale-105 transition-all disabled:bg-gray-400"
              >
                {isGeneratingCert
                  ? "กำลังสร้างไฟล์..."
                  : "ดาวน์โหลดเกียรติบัตร"}
              </button>

              <button
                onClick={() => router.replace("/")}
                className="w-full mt-4 border border-gray-300 py-3 rounded-2xl text-gray-600 hover:bg-gray-50 transition-all"
              >
                กลับหน้าหลัก
              </button>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }
  return (
    <ProtectedRoute>
      <Navbar />

      {/* ปรับปรุง Class ตรงนี้ */}
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed py-12 px-4"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <div className="max-w-4xl mx-auto mt-15">
          {/* เพิ่มสีพื้นหลังขาวโปร่งแสง หรือใส่ Card ครอบเพื่อให้ข้อความอ่านง่ายขึ้นบนพื้นหลัง */}
          <div className="bg-white/95 backdrop-blur-sm shadow-2xl p-8 md:p-12 rounded">
            <h1 className="text-3xl font-bold text-[#2D8CBA] text-center mb-2">
              แบบประเมินผล
            </h1>
            <p className="text-gray-500 text-center mb-10 italic">
              คะแนน 1-5 โดยที่ 5 หมายถึง พึงพอใจมากที่สุด
            </p>

            {/* Section 1 */}
            <section className="mb-12">
              <h2 className="text-xl font-bold text-white bg-[#2D8CBA] py-2 px-6 rounded-full inline-block mb-6 shadow-md">
                ส่วนที่ 1: แบบสอบถามระดับความมั่นใจ
              </h2>
              <div className="space-y-6">
                {confidenceQuestions.map((q, i) => (
                  <RatingRow
                    key={`conf-${i}`}
                    question={`${i + 1}. ${q}`}
                    value={confidenceRatings[i]}
                    onChange={(val) => handleRating("conf", i, val)}
                  />
                ))}
              </div>
            </section>

            {/* Section 2 */}
            <section className="mb-12">
              <h2 className="text-xl font-bold text-white bg-[#E98223] py-2 px-6 rounded-full inline-block mb-6 shadow-md">
                ส่วนที่ 2: ความพึงพอใจต่อ Web Game
              </h2>
              <div className="space-y-6">
                {satisfactionQuestions.map((q, i) => (
                  <RatingRow
                    key={`sat-${i}`}
                    question={`${i + 1}. ${q}`}
                    value={satisfactionRatings[i]}
                    onChange={(val) => handleRating("sat", i, val)}
                  />
                ))}
              </div>
            </section>

            {/* Other Comments */}
            <section className="mb-10">
              <h2 className="text-lg font-bold text-[#2D8CBA] mb-4">
                ข้อเสนอแนะอื่นๆ
              </h2>
              <textarea
                className="w-full p-4 border-2 border-gray-100 rounded-2xl focus:border-[#2D8CBA] outline-none transition-all shadow-inner bg-gray-50"
                rows={4}
                placeholder="พิมพ์ข้อความของคุณที่นี่..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
            </section>

            <div className="flex justify-center">
              <button
                onClick={handleSubmit}
                disabled={isSaving}
                className="bg-[#2D8CBA] text-white px-12 py-4 rounded-full text-xl font-bold shadow-lg hover:scale-105 active:scale-95 transition-all disabled:bg-gray-400 disabled:scale-100"
              >
                {isSaving ? "กำลังบันทึก..." : "ส่งแบบประเมิน"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// Component ย่อยสำหรับแถวประเมิน
function RatingRow({
  question,
  value,
  onChange,
}: {
  question: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 hover:bg-blue-50/50 rounded-2xl transition-colors border-b border-gray-50 last:border-none">
      <p className="text-gray-700 font-medium md:max-w-[60%] leading-relaxed">
        {question}
      </p>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            className={`w-10 h-10 md:w-12 md:h-12 rounded-full font-bold transition-all border-2 flex items-center justify-center
              ${
                value === num
                  ? "bg-[#2D8CBA] border-[#2D8CBA] text-white shadow-md scale-110"
                  : "bg-white border-gray-200 text-gray-400 hover:border-[#2D8CBA] hover:text-[#2D8CBA]"
              }`}
          >
            {num}
          </button>
        ))}
      </div>
    </div>
  );
}
