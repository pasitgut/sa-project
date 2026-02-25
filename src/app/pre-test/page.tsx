"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Pagination from "@/components/quiz/Pagination";
import QuestionCard from "@/components/quiz/QuestionCard";
import ScoreSummary from "@/components/quiz/ScoreSummary";
import { preTestSets } from "@/data/exam-sets";
import { useQuiz } from "@/hooks/useQuiz";
import { ExamSet } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { getExamResult } from "@/lib/firebase/firestore";
import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function PreTestPage() {
  const { user } = useAuth();
  const [selectedSet, setSelectedSet] = useState<ExamSet | null>(null);
  const [alreadyDone, setAlreadyDone] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!user) return;
    const init = async () => {
      const exisiting = await getExamResult(user.uid, "pretest");

      if (exisiting) {
        const setId = Math.random() < 0.5 ? 1 : 2;
        const selectedSet = preTestSets.find((s) => s.id === setId)!;
        setSelectedSet(selectedSet);
        setLoading(false);
        return;
      }

      const setId = Math.random() < 0.5 ? 1 : 2;
      const selectedSet = preTestSets.find((s) => s.id === setId)!;
      setSelectedSet(selectedSet);
      setLoading(false);
    };
    init();
  }, [user]);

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
        <div className="flex items-center justify-center min-h-[60vh] mt-15">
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
            type="pretest"
          />
        ) : (
          <main className="max-w-4xl mx-auto px-4 pt-4">
            <div className="relative text-center mb-10 mt-20">
              <h1 className="text-4xl font-bold text-[#1E74BC]">Pre-test</h1>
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
