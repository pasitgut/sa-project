import React from "react";

interface OptionItemProps {
  label: string;
  optionIndex: number;
  isSelected: boolean;
  onSelect: (optionIndex: number) => void;
  type?: "single" | "multiple"; // เพิ่ม type
}

const CheckIcon = () => (
  <svg
    className="w-4 h-4 text-white"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    strokeWidth="3"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const OptionItem: React.FC<OptionItemProps> = ({
  label,
  optionIndex,
  isSelected,
  onSelect,
  type = "multiple", // default เป็น multiple
}) => {
  return (
    <div
      onClick={() => onSelect(optionIndex)}
      className={`
        flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-all duration-200 group border
        ${
          isSelected
            ? "bg-white border-blue-200 shadow-sm"
            : "bg-transparent border-transparent hover:bg-white/60"
        }
      `}
    >
      {/* Indicator */}
      <div
        className={`
          ${type === "single" ? "w-8 h-8 rounded-full" : "w-8 h-8 rounded-full"}
          flex items-center justify-center border-2 transition-all duration-200 shrink-0
          ${
            isSelected
              ? "bg-[#1E74BC] border-[#1E74BC]"
              : "bg-white border-blue-200 group-hover:border-[#1E74BC]"
          }
        `}
      >
        {type === "multiple" && isSelected && <CheckIcon />}

        {type === "single" && (
          <div
            className={`
              w-3 h-3 rounded-full transition-all duration-200
              ${isSelected ? "bg-white scale-100" : "scale-0"}
            `}
          />
        )}
      </div>

      <span
        className={`text-xl font-medium transition-colors ${
          isSelected ? "text-[#1E74BC]" : "text-blue-900"
        }`}
      >
        {label}
      </span>
    </div>
  );
};

export default OptionItem;
