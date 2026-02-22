import { SimulationScenario } from "@/types";

export const scenariosData: SimulationScenario[] = [
  {
    id: "scenario-1",
    title: "สถานการณ์ที่ 1",
    description:
      "ชายไทยอายุ 66 ปี มารับการรักษาที่แผนกอายุรกรรมด้วยอาการเหนื่อยง่ายมากขึ้น โดยเฉพาะขณะเดิน มีอาการไอเรื้อรังร่วมกับมีเสมหะปริมาณมากเป็นเวลานาน ผู้ป่วยมีประวัติสูบบุหรี่วันละประมาณ 1 ซอง ต่อเนื่องมากกว่า 40 ปี จากการประเมินสัญญาณชีพพบว่า BP 142/86 mmHg PR 104 ครั้งต่อนาที RR 26 ครั้งต่อนาที BT 37.1 องศาเซลเซียส และ SpO₂ 89% ขณะหายใจ Room air การตรวจร่างกายระบบทางเดินหายใจ พบว่าผู้ป่วยมีลักษณะหายใจใช้กล้ามเนื้อช่วยหายใจ ทรวงอกมีลักษณะ barrel chest และมีเสมหะข้นสีขาวขุ่น",
    question: "จากสถานการณ์เสียงหายใจผิดปกติที่พบในผู้ป่วยรายนี้คือเสียงใด",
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
      // {
      //   id: "lung-right",
      //   label: "Right Lung",
      //   position: "top-[71%] left-[73%]",
      //   audioUrl: "/audios/finecrackle.mp3",
      // },
    ],

    diagnosisOptions: ["Fine Crackle", "Ronchi Crackle", "Stridor"],
    correctDiagnosis: [1],

    orderingActivity: {
      instruction:
        "เรียงลำดับการพยาบาลให้ถูกต้องตามลำดับความสำคัญ (Priority Nursing Care) ในผู้ป่วยรายนี้",
      items: [
        {
          id: "1",
          text: "ประเมินสัญญาณชีพ ลักษณะการหายใจ การใช้กล้ามเนื้อช่วยหายใจ และอาการ respiratory distress",
          correctPosition: 0,
        },
        {
          id: "2",
          text: "จัดท่านอนศีรษะสูง Semi- fowler’s position 30-45 องศา",
          correctPosition: 1,
        },
        {
          id: "3",
          text: "ดูแลทางเดินหายใจให้โล่ง โดยดูดเสมหะ (Suction) ตามความเหมาะสม และความต้องการของผู้ป่วย โดยใช้เทคนิคการกำจัดสิ่งอุดกั้นในทางเดินหายใจ เช่น การไออย่างมีประสิทธิภาพ การเคาะปอด",
          correctPosition: 2,
        },
        {
          id: "4",
          text: "สังเกตอาการและอาการแสดงของภาวะร่างกายพร่องออกซิเจน ได้แก่ การเปลี่ยนแปลงระดับความรู้สึกตัวกระสับกระส่าย สับสน หายใจลำบาก ชีพจรเร็วหรือผิดจังหวะ เหงื่อออก ปลายมือปลายเท้าซีดเย็น",
          correctPosition: 3,
        },
        {
          id: "5",
          text: "ให้ออกซิเจนตามแผนการรักษา Nasal cannula 2–3 ลิตร/นาที Keep SpO₂ 88–92% ตามแผนการรักษา",
          correctPosition: 4,
        },
        {
          id: "6",
          text: "ดูแลให้ผู้ป่วยได้รับยาทางหลอดเลือดดำตามแผนการรักษาของแพทย์ เช่น Dexamethasone และยาขยายหลอดลม เช่น Berodual, Budesonide, Albuterol, Ipratropium",
          correctPosition: 5,
        },
      ],
    },
  },
];
