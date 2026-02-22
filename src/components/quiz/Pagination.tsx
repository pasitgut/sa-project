import { Question, ExamAnswer } from "@/types";
import React from "react";

interface PaginationProps {
  questions: Question[];
  currentIndex: number;
  maxAccessibleIndex: number;
  answers: ExamAnswer[];
  onGoToQuestion: (index: number) => void;
  onSubmit: () => void;
}

const Pagination: React.FC<PaginationProps> = ({
  questions,
  currentIndex,
  maxAccessibleIndex,
  answers,
  onGoToQuestion,
  onSubmit,
}) => {
  const isAllAnswered = answers.length === questions.length;

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 select-none pb-10">
      {questions.map((question, index) => {
        const isActive = index === currentIndex;
        const isLocked = index > maxAccessibleIndex;

        const hasAnswer =
          answers.find((a) => a.questionId === question.id)?.selectedAnswers
            .length > 0;

        let btnClass =
          "w-10 h-10 rounded-lg text-lg font-bold transition-all duration-200 ";

        if (isActive) {
          btnClass +=
            "bg-[#1E74BC] text-white shadow-md scale-110 ring-2 ring-blue-200 cursor-pointer";
        } else if (isLocked) {
          btnClass += "bg-gray-200 text-gray-400 cursor-not-allowed";
        } else if (hasAnswer) {
          btnClass +=
            "bg-blue-100 text-[#1E74BC] hover:bg-blue-200 cursor-pointer";
        } else {
          btnClass +=
            "bg-white border-2 border-[#1E74BC] text-[#1E74BC] hover:bg-blue-50 cursor-pointer";
        }

        return (
          <button
            key={question.id}
            onClick={() => !isLocked && onGoToQuestion(index)}
            disabled={isLocked}
            className={btnClass}
          >
            {index + 1}
          </button>
        );
      })}

      <button
        onClick={onSubmit}
        disabled={!isAllAnswered}
        className={`
          ml-4 px-8 h-10 rounded-lg font-bold text-white transition-all shadow-sm
          ${
            isAllAnswered
              ? "bg-[#1E74BC] hover:bg-gray-500 cursor-pointer"
              : "bg-gray-300 cursor-not-allowed opacity-70"
          }
        `}
      >
        Submit
      </button>
    </div>
  );
};

export default Pagination;
