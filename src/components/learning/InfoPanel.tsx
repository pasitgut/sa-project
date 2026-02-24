import React, { useEffect, useState } from "react";
import { User, Stethoscope } from "lucide-react";
import AudioPlayer from "../audio/AudioPlayer";
import { audioMap, contentData, nursingSounds } from "@/data/learning";
interface InfoPanelProps {
  activeSound: string;
  switchModel: () => void;
}
interface InfoPanelProps {
  activeSound: string;
  switchModel: () => void;
}

const InfoPanel: React.FC<InfoPanelProps> = ({ activeSound, switchModel }) => {
  const [activeTab, setActiveTab] = useState<"general" | "nursing">("general");

  const hasNursingContent = nursingSounds.includes(activeSound);

  useEffect(() => {
    setActiveTab("general");
  }, [activeSound]);

  const currentData = contentData[activeSound];

  const formatListText = (text?: string) => {
    if (!text) return "";
    return text.replace(/(\d+\.)/g, "\n$1").trim();
  };

  const renderGeneralContent = () => {
    if (!currentData)
      return (
        <p className="text-gray-500 text-[10px] lg:text-base">
          ไม่พบข้อมูลสำหรับเสียงนี้
        </p>
      );

    return (
      <div className="space-y-3 lg:space-y-4">
        {/* ป้ายกำกับ Normal / Abnormal */}
        <div className="hidden lg:flex items-center gap-2 mb-2">
          <span
            className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
              currentData.type === "normal"
                ? "bg-green-100 text-green-700 border border-green-200"
                : "bg-red-100 text-red-700 border border-red-200"
            }`}
          >
            {currentData.type} Sound
          </span>
        </div>

        {currentData.mechanism && (
          <div>
            <h4 className="font-bold text-[#008CC9] mb-0.5 lg:mb-1 text-[11px] lg:text-base">
              กลไกการเกิด
            </h4>
            <p className="text-gray-600 whitespace-pre-line text-[10px] lg:text-sm">
              {currentData.mechanism}
            </p>
          </div>
        )}

        {currentData.characteristics && (
          <div>
            <h4 className="font-bold text-[#008CC9] mb-0.5 lg:mb-1 text-[11px] lg:text-base">
              ลักษณะของเสียง
            </h4>
            <p className="text-gray-600 whitespace-pre-line text-[10px] lg:text-sm">
              {formatListText(currentData.characteristics)}
            </p>
          </div>
        )}

        {currentData.location && (
          <div>
            <h4 className="font-bold text-[#008CC9] mb-0.5 lg:mb-1 text-[11px] lg:text-base">
              {currentData.type === "normal"
                ? "ตำแหน่งที่ฟัง"
                : "ตำแหน่งที่ฟังพบได้บ่อย"}
            </h4>
            <p className="text-gray-600 whitespace-pre-line text-[10px] lg:text-sm">
              {currentData.location}
            </p>
          </div>
        )}

        {currentData.diseaseOrCondition && (
          <div>
            <h4 className="font-bold text-[#008CC9] mb-0.5 lg:mb-1 text-[11px] lg:text-base">
              โรค หรือภาวะที่พบ {currentData.name} Sound{" "}
            </h4>
            <p className="text-gray-600 whitespace-pre-line text-[10px] lg:text-sm">
              {formatListText(currentData.diseaseOrCondition)}
            </p>
          </div>
        )}
      </div>
    );
  };

  const renderNursingContent = () => {
    if (!currentData?.nursing)
      return (
        <p className="text-gray-500 text-[10px] lg:text-base">
          ไม่พบข้อมูลการพยาบาล
        </p>
      );

    return (
      <div className="space-y-4">
        <div>
          <h4 className="font-bold text-[#008CC9] mb-1 lg:mb-2 text-[11px] lg:text-base">
            Nursing Interventions
          </h4>
          <p className="text-gray-600 whitespace-pre-line leading-relaxed text-[10px] lg:text-sm">
            {formatListText(currentData.nursing)}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-2 lg:gap-6 w-full max-w-md h-full">
      {/* ================= DESKTOP HEADER ================= */}
      <h2 className="hidden lg:block text-3xl font-bold text-[#008CC9]">
        Learning materials
      </h2>

      {/* Legend & Icon - ONLY DESKTOP */}
      <div className="hidden lg:flex items-start justify-between">
        <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm font-medium text-[#008CC9]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue-500 ring-2 ring-blue-200"></span>{" "}
            Trachea
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 ring-2 ring-red-200"></span>{" "}
            Upper lobe
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-orange-500 ring-2 ring-orange-200"></span>{" "}
            Middle lobe
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-fuchsia-500 ring-2 ring-fuchsia-200"></span>{" "}
            Lower lobe
          </div>
        </div>
        {/* <div className="text-[#004e64]">
        <button
  onClick={switchModel}
  className="pl-3 md:pl-5 border-l border-gray-300 hover:scale-110 transition-transform flex items-center justify-center"
>
  <img
    src="/assets/standing-human-body-silhouette.png"
    alt="Switch Model"
    className="h-7 w-7 md:h-9 md:w-9 object-contain"
  />
</button>
          <button
            onClick={switchModel}
            className="hover:scale-105 transition-transform"
          >
            <User className="h-12 w-12" />
          </button>
        </div> */}

        <div className="text-[#004e64]">
        <button
  onClick={switchModel}
  className="pl-3 md:pl-5 border-l border-gray-300 hover:scale-110 transition-transform flex items-center justify-center"
>Change mode
  <img
    src="/assets/standing-human-body-silhouette.png"
    alt="Switch Model"
    className="h-7 w-7 md:h-9 md:w-9 object-contain"
  />
</button></div>
        
      </div>
      {/* ================================================== */}

      {/* Content Card (Responsive Mobile / Desktop) */}
      <div className="mt-0 lg:mt-2 flex-1 flex flex-col min-h-0 h-full">
        {/* Tab Buttons (ลดขนาดบน Mobile) */}
        <div className="flex gap-2 mb-2 lg:mb-4">
          <button
            onClick={() => setActiveTab("general")}
            className={`
                px-2 py-1.5 lg:px-6 lg:py-2 rounded-full font-bold text-[10px] lg:text-lg transition-all border lg:border-2 flex-1 lg:flex-none text-center
                ${
                  activeTab === "general"
                    ? "bg-[#008CC9] text-white border-[#008CC9]"
                    : "bg-white text-[#008CC9] border-[#008CC9] hover:bg-blue-50"
                }
            `}
          >
            <span className="lg:hidden">General</span>
            <span className="hidden lg:inline">{activeSound}</span>
          </button>

          {hasNursingContent && (
            <button
              onClick={() => setActiveTab("nursing")}
              className={`
                    flex items-center justify-center gap-1 lg:gap-2 px-2 py-1.5 lg:px-6 lg:py-2 rounded-full font-bold text-[10px] lg:text-lg transition-all border lg:border-2 flex-1 lg:flex-none
                    ${
                      activeTab === "nursing"
                        ? "bg-[#008CC9] text-white border-[#008CC9]"
                        : "bg-white text-[#008CC9] border-[#008CC9] hover:bg-blue-50"
                    }
                `}
            >
              <Stethoscope className="w-3 h-3 lg:w-5 lg:h-5" />
              Nursing
            </button>
          )}
        </div>

        {/* กล่องเนื้อหาและการเล่นเสียง */}
        <div className="border border-[#008CC9] lg:border-2 rounded-[20px] lg:rounded-2xl p-3 lg:p-6 bg-white relative flex-1 flex flex-col justify-between shadow-sm min-h-[180px] lg:min-h-[300px]">
          {/* Scrollable Content */}
          <div className="leading-relaxed animate-fadeIn overflow-y-auto h-full pr-1.5 lg:pr-2 scrollbar-thin scrollbar-thumb-blue-200 scrollbar-track-transparent">
            {activeTab === "general"
              ? renderGeneralContent()
              : renderNursingContent()}
          </div>

          {/* Audio Player */}
          <div className="mt-2 lg:mt-6 flex flex-row items-center gap-2 lg:gap-4 text-gray-700 font-bold border-t border-gray-100 pt-2 lg:pt-4 flex-shrink-0">
            <AudioPlayer src={audioMap[activeSound]} />
            <span className="text-[10px] lg:text-base text-[#008CC9] lg:text-gray-700 truncate w-full">
              {activeSound}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;
