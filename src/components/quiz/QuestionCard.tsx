import React from "react";
import OptionItem from "./OptionItem";
import { Question } from "@/types";

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedOptions: number[];
  onOptionSelect: (optionIndex: number) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  selectedOptions,
  onOptionSelect,
}) => {
  const isMultiple = question.type === "multiple";
  return (
    <div className="mb-16">
      {/* Question Text Header */}
      <div className="p-6 ">
        <h2 className="flex text-2xl font-bold text-[#1E74BC] leading-relaxed">
          <span className="mr-2">{index + 1}.</span>
          <div className="flex gap-2 ">
            {" "}
            {question.question}
            <span className="block mt-2 text-lg font-normal text-blue-400">
              {isMultiple ? "(เลือกตอบมากกว่า 1 คำตอบ)" : ""}
            </span>{" "}
          </div>
        </h2>
      </div>

      {/* Options List */}
      <div className="space-y-4 pl-2">
        {question.options.map((option, optionIndex) => (
          <OptionItem
            key={optionIndex}
            label={option}
            optionIndex={optionIndex}
            isSelected={selectedOptions.includes(optionIndex)}
            onSelect={onOptionSelect}
            type={question.type}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
