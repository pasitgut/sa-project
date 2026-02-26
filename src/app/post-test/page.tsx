"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Pagination from "@/components/quiz/Pagination";
import QuestionCard from "@/components/quiz/QuestionCard";
import ScoreSummary from "@/components/quiz/ScoreSummary";
import { postTestSets } from "@/data/exam-sets";
import { useQuiz } from "@/hooks/useQuiz";
import { ExamSet } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { getExamResult } from "@/lib/firebase/firestore";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { useRouter } from "next/navigation";

export default function PreTestPage() {
  const router = useRouter();
  const { user, profile } = useAuth();
  const [selectedSet, setSelectedSet] = useState<ExamSet | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!user || !profile || selectedSet) return;
    const init = async () => {
      if (!profile?.simulationCompleted) {
        router.push("/");
        return;
      }
      // ยังไม่ได้ทำ post-test เอา pre-test มา
      if (!profile?.postTestCompleted) {
        const setId = profile?.preTestSetId;
        const set = postTestSets.find((s) => s.id === setId)!;
        setSelectedSet(set);
        setLoading(false);
        return;
      }
      // ทำแล้ว ให้สุ่ม
      const setId = Math.random() < 0.5 ? 1 : 2;
      const set = postTestSets.find((s) => s.id === setId)!;
      setSelectedSet(set);
      setLoading(false);
    };
    init();
  }, [user, profile, selectedSet, router]);

  const {
    questions,
    currentQuestion,
    currentQuestionIndex,
    answers,
    maxAccessQuestion,
    isFinished,
    score,
    handleOptionSelect,
    goToQuestion,
    handleSubmit,
  } = useQuiz(selectedSet);

  // ✅ ป้องกัน crash
  const selectedOptions = useMemo(() => {
    if (!currentQuestion) return [];

    return (
      answers.find((a) => a.questionId === currentQuestion.id)
        ?.selectedAnswers || []
    );
  }, [answers, currentQuestion]);

  if (!currentQuestion && !isFinished) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F0F6FF] text-[#1E74BC]">
        Loading Quiz...
      </div>
    );
  }

  if (loading) {
    return (
      <ProtectedRoute>
        <Navbar />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed flex flex-col"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <Navbar />

        {isFinished ? (
          <ScoreSummary
            score={score}
            totalQuestions={questions.length}
            type="posttest"
          />
        ) : (
          <main className="max-w-4xl mx-auto px-4 pt-4">
            <div className="relative text-center mb-10 mt-20">
              <h1 className="text-4xl font-bold text-[#1E74BC]">Post-Test</h1>
            </div>

            {currentQuestion && (
              <QuestionCard
                question={currentQuestion}
                index={currentQuestionIndex}
                selectedOptions={selectedOptions}
                onOptionSelect={handleOptionSelect}
              />
            )}

            <Pagination
              questions={questions}
              currentIndex={currentQuestionIndex}
              maxAccessibleIndex={maxAccessQuestion}
              answers={answers}
              onGoToQuestion={goToQuestion}
              onSubmit={handleSubmit}
            />
          </main>
        )}
      </div>
    </ProtectedRoute>
  );
}
