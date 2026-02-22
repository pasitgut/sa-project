import { useEffect, useMemo, useState } from "react";
import { ExamSet, Question, ExamAnswer, ExamResult } from "@/types";
import { calculateTotalScore } from "@/lib/scoring";
import { saveExamResult } from "@/lib/firebase/firestore";
import { useAuth } from "./useAuth";

interface QuizState {
  setId: number;
  questions: Question[];
  currentQuestionIndex: number;
  answers: ExamAnswer[];
  score: number;
  isFinished: boolean;
  type: "pretest" | "posttest";
}

export const useQuiz = (examSet: ExamSet | null) => {
  const { user, profile, refreshProfile } = useAuth();
  const [state, setState] = useState<QuizState>({
    setId: 0,
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    score: 0,
    isFinished: false,
    type: "pretest",
  });

  // โหลดคำถามจาก examSet
  useEffect(() => {
    if (!examSet) return;
    setState({
      setId: examSet.id,
      questions: examSet.questions,
      currentQuestionIndex: 0,
      answers: [],
      score: 0,
      isFinished: false,
      type: examSet.examType,
    });
  }, [examSet]);

  const currentQuestion = state.questions[state.currentQuestionIndex];

  // หา index ของคำถามแรกที่ยังไม่ตอบ
  const maxAccessQuestion = useMemo(() => {
    const firstUnanswered = state.questions.findIndex((q) => {
      return !state.answers.find((a) => a.questionId === q.id);
    });

    return firstUnanswered === -1
      ? state.questions.length - 1
      : firstUnanswered;
  }, [state.questions, state.answers]);

  const handleOptionSelect = (optionIndex: number) => {
    if (!currentQuestion) return;

    setState((prev) => {
      const existing = prev.answers.find(
        (a) => a.questionId === currentQuestion.id,
      );

      let updatedAnswers: number[] = [];

      if (currentQuestion.type === "single") {
        updatedAnswers = [optionIndex];
      } else {
        const currentSelected = existing?.selectedAnswers || [];

        if (currentSelected.includes(optionIndex)) {
          updatedAnswers = currentSelected.filter((i) => i !== optionIndex);
        } else {
          updatedAnswers = [...currentSelected, optionIndex];
        }
      }

      const newAnswer: ExamAnswer = {
        questionId: currentQuestion.id,
        selectedAnswers: updatedAnswers,
      };

      const filtered = prev.answers.filter(
        (a) => a.questionId !== currentQuestion.id,
      );

      return {
        ...prev,
        answers: [...filtered, newAnswer],
      };
    });
  };

  const goToQuestion = (index: number) => {
    if (
      index >= 0 &&
      index < state.questions.length &&
      index <= maxAccessQuestion
    ) {
      setState((prev) => ({
        ...prev,
        currentQuestionIndex: index,
      }));
    }
  };

  const handleSubmit = async () => {
    if (!user || !profile || !examSet) return null;

    if (state.answers.length < state.questions.length) {
      return null;
    }

    const totalScore = calculateTotalScore(state.questions, state.answers);
    console.log("Total Score: ", totalScore);
    if (state.type === "pretest") {
      if (!profile?.preTestCompleted) {
        await saveExamResult(user!.uid, state.type, {
          setId: state.setId,
          answers: state.answers,
          score: totalScore,
          completedAt: new Date(),
        });
        console.log("Save first pretest attempt");
        await refreshProfile();
      }
    } else if (state.type === "posttest") {
      if (!profile?.postTestCompleted) {
        await saveExamResult(user!.uid, state.type, {
          setId: state.setId,
          answers: state.answers,
          score: totalScore,
          completedAt: new Date(),
        });
        console.log("Save first posttest attempt");
        await refreshProfile();
      }
    }

    setState((prev) => ({ ...prev, isFinished: true, score: totalScore }));
  };

  return {
    ...state,
    currentQuestion,
    maxAccessQuestion,
    handleOptionSelect,
    goToQuestion,
    handleSubmit,
  };
};
