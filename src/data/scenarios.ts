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
      success:
        "/assets/Gemini_Generated_Image_je9xstje9xstje9x-Photoroom (1) 1.png",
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

    diagnosisOptions: ["Fine Crackle", "Rhonchi", "Stridor"],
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
  {
    id: "scenario-2",
    title: "สถานการณ์ที่ 2",
    description:
      "ผู้ป่วยชายไทย อายุ 73 ปี เข้ารับการรักษาที่โรงพยาบาล ด้วยอาการมีไข้ หนาวสั่น ไอมีเสมหะ ร่วมกับอาการหายใจเหนื่อยมากขึ้น ญาติสังเกตว่าผู้ป่วยอ่อนเพลีย รับประทานอาหารได้น้อย จึงนำส่งโรงพยาบาล ผู้ป่วยมีโรคประจำตัว ได้แก่ ความดันโลหิตสูง และมีประวัติโรคหลอดเลือดสมองในอดีต มีประวัติสูบบุหรี่เป็นเวลานาน ปัจจุบันเลิกสูบแล้ว จากการประเมินสัญญาณชีพพบว่า BT 38.3 องศาเซลเซียส PR 112 ครั้ง/นาที RR 28 ครั้ง/นาที BP 98/59 มิลลิเมตรปรอท และOxygen saturation 90–92% ขณะหายใจ Room air",
    question: "จากสถานการณ์เสียงหายใจผิดปกติที่พบในผู้ป่วยรายนี้คือเสียงใด",
    images: {
      patient:
        "/assets/Gemini_Generated_Image_je9xstje9xstje9x-Photoroom (1) 1.png",
      info: "/assets/info2.png",
      success:
        "/assets/Gemini_Generated_Image_je9xstje9xstje9x-Photoroom (1) 1.png",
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

    diagnosisOptions: ["Fine Crackle", "Ronchi Crackle", "Bronchial"],
    correctDiagnosis: [0, 2],

    orderingActivity: {
      instruction:
        "เรียงลำดับการพยาบาลให้ถูกต้องตามลำดับความสำคัญ (Priority Nursing Care) ในผู้ป่วยรายนี้",
      items: [
        {
          id: "1",
          text: "จัดท่าผู้ป่วยนอนศีรษะสูง Semi -Fowler’s position 30-45 องศา",
          correctPosition: 0,
        },
        {
          id: "2",
          text: "ประเมินสัญญาณชีพทุก 1 ชั่วโมง ได้แก่ อัตราการเต้นหัวใจ ความดันโลหิต อัตราการหายใจ ลักษณะการหายใจ และความเข้มข้นออกซิเจนในเลือด",
          correctPosition: 1,
        },
        {
          id: "3",
          text: "ประเมินการหายใจ ได้แก่ ความลึก ลักษณะการหายใจ ไม่ใช้กล้ามเนื้อหน้าท้องช่วยในการหายใจ และอาการเขียวคล้ำ",
          correctPosition: 2,
        },
        {
          id: "4",
          text: "ดูแลให้ได้รับ Oxygen HFNC 40 LPM, FiO2 0.4% ตามแผนการรักษาของแพทย์ และติดตามค่า Oxygen saturation อย่างต่อเนื่อง",
          correctPosition: 3,
        },
        {
          id: "5",
          text: "ดูแลทางเดินหายใจให้โล่ง โดยการเคาะปอด และดูดเสมหะ ตามความเหมาะสมและความต้องการของผู้ป่วย",
          correctPosition: 4,
        },
        {
          id: "6",
          text: "ดูแลให้ได้รับยาตามแผนการรักษาของแพทย์ เช่น ยาขยายหลอดลม Berodual ยาฆ่าเชื้อ เช่น Meropenam ร่วมกับ Colistin",
          correctPosition: 5,
        },
        {
          id: "7",
          text: "ดูแลให้ได้รับสารน้ำอย่างเพียงพอ",
          correctPosition: 6,
        },
        {
          id: "8",
          text: "ดูแลให้ความรู้เรื่องการหายใจอย่างลึก และการไออย่างมีประสิทธิภาพ",
          correctPosition: 7,
        },
      ],
    },
  },
  {
    id: "scenario-3",
    title: "สถานการณ์ที่ 3",
    description:
      "นายสมชาย อายุ 45 ปี อาชีพพนักงานก่อสร้าง มีประวัติเป็นโรคหอบหืดตั้งแต่อายุประมาณ 20 ปี มีประวัติการใช้ยาพ่นไม่สม่ำเสมอ เนื่องจากเห็นว่าไม่มีอาการในช่วงปกติ ผู้ป่วยมีพฤติกรรมสูบบุหรี่เป็นครั้งคราวเมื่ออยู่กับเพื่อนร่วมงาน 1 วันก่อนมาโรงพยาบาล ผู้ป่วยทำงานกลางแจ้งตลอดทั้งวัน หลังเลิกงานเริ่มมีอาการไอมาก แน่นหน้าอก และรู้สึกหายใจไม่อิ่ม อาการเป็นมากขึ้นในช่วงกลางคืน ไม่สามารถนอนราบได้ ต้องลุกขึ้นนั่งเพื่อช่วยให้หายใจสะดวกขึ้น แม้จะพ่นยาขยายหลอดลมแล้ว อาการก็ยังไม่ทุเลา เช้าวันถัดมา ผู้ป่วยมีอาการหายใจหอบเหนื่อยมากขึ้น พูดได้เพียงเป็นคำ ๆ รู้สึกกลัวว่าจะหายใจไม่ออก ญาติจึงรีบนำส่งห้องฉุกเฉินของโรงพยาบาล การประเมินสภาพเมื่อแรกรับ BT 37.2 °C PR 118 ครั้ง/นาที RR 30 ครั้ง/นาที BP 148/92 mmHg O2 sat 89 % (room air)",
    question: "จากสถานการณ์เสียงหายใจผิดปกติที่พบในผู้ป่วยรายนี้คือเสียงใด",
    images: {
      patient:
        "/assets/Gemini_Generated_Image_je9xstje9xstje9x-Photoroom (1) 1.png",
      info: "/assets/info3.png",
      success:
        "/assets/Gemini_Generated_Image_je9xstje9xstje9x-Photoroom (1) 1.png",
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
        audioUrl: "/audios/wheezes.mp3",
      },
    ],

    diagnosisOptions: ["Fine Crackle", "Wheezes", "Stridor"],
    correctDiagnosis: [1],

    orderingActivity: {
      instruction:
        "เรียงลำดับการพยาบาลให้ถูกต้องตามลำดับความสำคัญ (Priority Nursing Care) ในผู้ป่วยรายนี้",
      items: [
        {
          id: "1",
          text: "ดูแลจัดท่านอนศีรษะสูง Semi-Fowler’s position 30-45 องศา",
          correctPosition: 0,
        },
        {
          id: "2",
          text: "ประเมินสัญญาณชีพทุก 15 นาที 4 ครั้ง 30 นาที 2 ครั้ง และทุก 1 ชั่วโมง จนกว่าอาการคงที่ค่อยประเมินทุก 4 ชั่วโมง ประเมินลักษณะการหายใจ และอาการ cyanosis ประเมินเสียงการหายใจที่ผิดปกติ เช่น Wheezing crepitation สังเกตอาการไอ ลักษณะเสมหะ อาการหายใจลำบากทุก 2 ชั่วโมง",
          correctPosition: 1,
        },
        {
          id: "3",
          text: "ประเมินระดับความรู้สึกตัว รูม่านตา อาการปลายมือ ปลายเท้าเขียว ซีด ทุกชั่วโมง และประเมินสีผิว อาการเขียวคล้ำ ทุก 4 ชั่วโมง",
          correctPosition: 2,
        },
        {
          id: "4",
          text: "ดูแลให้ได้รับ Oxygen nasal cannula 3-5 LPM ตามแผนการรักษาของแพทย์",
          correctPosition: 3,
        },
        {
          id: "5",
          text: "ดูแลให้ได้รับยาพ่น Berodual และยา Dexamethasone ตามแผนการรักษาของแพทย์",
          correctPosition: 4,
        },
        {
          id: "6",
          text: "ดูแลทางเดินหายใจให้โล่ง โดยการเคาะปอด และดูดเสมหะ ตามความเหมาะสม และความต้องการของผู้ป่วย",
          correctPosition: 5,
        },
        {
          id: "7",
          text: "ดูแลให้ความรู้ผู้ป่วยเรื่องการหายใจเข้าออกลึก ๆ และสอนการไอที่มีประสิทธิภาพ",
          correctPosition: 6,
        },
        {
          id: "8",
          text: "ดูแลช่วยเหลือผู้ป่วยทำกิจวัตรประจำวัน",
          correctPosition: 7,
        },
        {
          id: "9",
          text: "เตรียมอุปกรณ์ช่วยฟื้นคืนชีพและใส่ท่อช่วยหายใจ พร้อมรายงานแพทย์ทันทีหากอาการไม่ตอบสนองต่อยา",
          correctPosition: 8,
        },
      ],
    },
  },
];
