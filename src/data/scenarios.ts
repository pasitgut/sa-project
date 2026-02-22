import { SimulationScenario } from "@/types";

export const scenariosData: SimulationScenario[] = [
  {
    id: "scenario-1",
    title: "สถานการณ์ที่ 1",
    description: "Acute exacerbation with COPD",
    images: {
      patient:
        "/assets/Gemini_Generated_Image_je9xstje9xstje9x-Photoroom (1) 1.png",
      info: "/assets/info1.png",
      success: "/assets/",
    },

    draggableItems: {
      id: "stethoscope",
      label: "Stethoscope",
    },

    droppableZones: [
      {
        id: "lung-left",
        label: "Left Lung",
        position: "top-[63%] left-[65%]",
        audioUrl: "/audios/ronchicrackle.mp3",
      },
      {
        id: "lung-right",
        label: "Right Lung",
        position: "top-[71%] left-[73%]",
        audioUrl: "/audios/finecrackle.mp3",
      },
    ],

    diagnosisOptions: ["Fine Crackle", "Coarse Crackle", "Stridor"],
    correctDiagnosis: [1, 2],

    orderingActivity: {
      instruction: "จงให้การพยาบาลผู้ป่วย พร้อมเรียงลำดับตามความสำคัญ",
      items: [
        { id: "1", text: "ประเมินสัญญาณชีพทุก 4 ชั่วโมง", correctPosition: 0 },
        { id: "2", text: "จัดท่านอนศีรษะสูง 30 องศา", correctPosition: 1 },
        { id: "3", text: "ให้ยา Beradual 4 NB", correctPosition: 2 },
        { id: "4", text: "ให้ O2 nasal cannula 2-3 LPM", correctPosition: 3 },
        { id: "5", text: "เคาะปอด", correctPosition: 4 },
        { id: "6", text: "ติดตามผล ABG", correctPosition: 5 },
      ],
    },
  },
];
