import { ExamSet } from "@/types";

export const preTestSets: ExamSet[] = [
  {
    id: 1,
    examType: "pretest",
    questions: [
      {
        id: "pre1-q1",
        type: "single",
        question: "เสียงหายใจปกติ (Vesicular breath sound) มีลักษณะอย่างไร?",
        options: [
          "เสียงหายใจเข้าดังกว่าหายใจออก อัตราส่วน I:E = 3:1",
          "เสียงหายใจเข้าและออกดังเท่ากัน อัตราส่วน I:E = 1:1",
          "เสียงหายใจออกดังกว่าหายใจเข้า อัตราส่วน I:E = 1:3",
          "ไม่มีเสียงหายใจออก",
        ],
        correctAnswers: [0],
      },
      {
        id: "pre1-q2",
        type: "single",
        question: "เสียง Crackles (Rales) พบในภาวะใด?",
        options: [
          "หลอดลมตีบ",
          "ปอดบวมน้ำ (Pulmonary edema)",
          "เยื่อหุ้มปอดอักเสบ",
          "ปอดแฟบ (Atelectasis)",
        ],
        correctAnswers: [1],
      },
      {
        id: "pre1-q3",
        type: "multiple",
        question: "เสียง Wheezing พบได้ในภาวะใดบ้าง? (เลือก 2 ข้อ)",
        options: [
          "โรคหืด (Asthma)",
          "ปอดบวม (Pneumonia)",
          "หลอดลมอักเสบเรื้อรัง (Chronic bronchitis)",
          "วัณโรค (Tuberculosis)",
        ],
        correctAnswers: [0, 2],
      },
      {
        id: "pre1-q4",
        type: "single",
        question: "ตำแหน่งที่เหมาะสมในการฟังเสียง Bronchial breath sound คือ?",
        options: [
          "บริเวณฐานปอดด้านหลัง",
          "บริเวณเหนือหลอดลมใหญ่ (Trachea)",
          "บริเวณรักแร้",
          "บริเวณหน้าอกส่วนล่าง",
        ],
        correctAnswers: [1],
      },
      {
        id: "pre1-q5",
        type: "multiple",
        question:
          "การพยาบาลผู้ป่วยที่ได้ยินเสียง Stridor มีอะไรบ้าง? (เลือก 3 ข้อ)",
        options: [
          "จัดท่านั่ง Semi-Fowler",
          "เตรียมอุปกรณ์ช่วยหายใจ",
          "ดูดเสมหะ",
          "ให้ยาขยายหลอดลมตามแผนการรักษา",
          "จำกัดน้ำดื่ม",
        ],
        correctAnswers: [0, 1, 3],
      },
      {
        id: "pre1-q6",
        type: "single",
        question: "เสียง Pleural friction rub มีลักษณะคล้ายเสียงใด?",
        options: [
          "เสียงนกหวีด",
          "เสียงฟองอากาศแตก",
          "เสียงถูหนังเสียดสี",
          "เสียงกรน",
        ],
        correctAnswers: [2],
      },
      {
        id: "pre1-q7",
        type: "single",
        question: "เสียง Rhonchi เกิดจากสาเหตุใด?",
        options: [
          "การสั่นสะเทือนของเยื่อหุ้มปอด",
          "การสะสมของเสมหะในทางเดินหายใจขนาดใหญ่",
          "การแตกของถุงลม",
          "การตีบของหลอดลมขนาดเล็ก",
        ],
        correctAnswers: [1],
      },
      {
        id: "pre1-q8",
        type: "multiple",
        question: "หลักการฟังเสียงปอดที่ถูกต้อง มีอะไรบ้าง? (เลือก 2 ข้อ)",
        options: [
          "ใช้ด้าน Diaphragm ของ Stethoscope",
          "ให้ผู้ป่วยหายใจทางจมูก",
          "ฟังเปรียบเทียบซ้าย-ขวาในตำแหน่งเดียวกัน",
          "ฟังจากฐานปอดไปยอดปอด",
        ],
        correctAnswers: [0, 2],
      },
      {
        id: "pre1-q9",
        type: "single",
        question: "Diminished breath sound หมายถึง?",
        options: [
          "เสียงหายใจดังกว่าปกติ",
          "เสียงหายใจเบากว่าปกติหรือไม่ได้ยิน",
          "เสียงหายใจมีเสียงแทรก",
          "เสียงหายใจมีจังหวะผิดปกติ",
        ],
        correctAnswers: [1],
      },
      {
        id: "pre1-q10",
        type: "single",
        question:
          "ผู้ป่วยที่ได้ยินเสียง Fine crackles ที่ฐานปอดทั้งสองข้าง ควรสงสัยภาวะใดมากที่สุด?",
        options: [
          "โรคหืด",
          "ภาวะหัวใจวาย (Heart failure)",
          "ปอดอุดกั้นเรื้อรัง (COPD)",
          "หลอดลมอักเสบเฉียบพลัน",
        ],
        correctAnswers: [1],
      },
    ],
  },
  {
    id: 2,
    examType: "pretest",
    questions: [
      {
        id: "pre2-q1",
        type: "single",
        question: "Bronchial breath sound ปกติจะได้ยินที่ตำแหน่งใด?",
        options: [
          "ที่ฐานปอดทั้ง 2 ข้าง",
          "บริเวณ Trachea และ Manubrium",
          "บริเวณรักแร้ (Axilla)",
          "บริเวณหลังต่ำกว่าสะบัก",
        ],
        correctAnswers: [1],
      },
      {
        id: "pre2-q2",
        type: "single",
        question: "เสียง Coarse crackles ต่างจาก Fine crackles อย่างไร?",
        options: [
          "เสียงดังกว่าและเกิดในช่วงหายใจออก",
          "เสียงเบากว่าและเกิดในช่วงหายใจเข้า",
          "เสียงดังกว่า ต่ำกว่า และนานกว่า",
          "เสียงเบากว่า สูงกว่า และสั้นกว่า",
        ],
        correctAnswers: [2],
      },
      {
        id: "pre2-q3",
        type: "multiple",
        question: "การดูแลผู้ป่วยที่มีเสียง Crackles มีอะไรบ้าง? (เลือก 2 ข้อ)",
        options: [
          "กระตุ้นให้ไอและหายใจลึก",
          "จำกัดการเคลื่อนไหว",
          "จัดท่าระบายเสมหะ (Postural drainage)",
          "ให้นอนราบตลอดเวลา",
        ],
        correctAnswers: [0, 2],
      },
      {
        id: "pre2-q4",
        type: "single",
        question: "เสียง Stridor มักบ่งบอกถึงปัญหาที่ตำแหน่งใด?",
        options: [
          "ถุงลมปอด",
          "เยื่อหุ้มปอด",
          "ทางเดินหายใจส่วนบน",
          "หลอดลมขนาดเล็ก",
        ],
        correctAnswers: [2],
      },
      {
        id: "pre2-q5",
        type: "multiple",
        question:
          "ข้อใดเป็นเสียงหายใจผิดปกติ (Adventitious breath sounds)? (เลือก 3 ข้อ)",
        options: [
          "Vesicular",
          "Wheezing",
          "Crackles",
          "Bronchovesicular",
          "Pleural friction rub",
        ],
        correctAnswers: [1, 2, 4],
      },
      {
        id: "pre2-q6",
        type: "single",
        question: "ผู้ป่วย COPD มักได้ยินเสียงปอดผิดปกติชนิดใด?",
        options: [
          "Pleural friction rub",
          "Stridor",
          "Wheezing และ Rhonchi",
          "Fine crackles เพียงอย่างเดียว",
        ],
        correctAnswers: [2],
      },
      {
        id: "pre2-q7",
        type: "single",
        question: "การฟังเสียงปอด ควรให้ผู้ป่วยอยู่ในท่าใด?",
        options: [
          "นอนคว่ำ",
          "นั่งตัวตรงหรือเอนไปข้างหน้าเล็กน้อย",
          "นอนตะแคง",
          "นอนหงายศีรษะสูง 90 องศา",
        ],
        correctAnswers: [1],
      },
      {
        id: "pre2-q8",
        type: "multiple",
        question:
          "การเตรียมผู้ป่วยก่อนฟังเสียงปอดที่ถูกต้อง มีอะไรบ้าง? (เลือก 2 ข้อ)",
        options: [
          "อธิบายขั้นตอนให้ผู้ป่วยทราบ",
          "ให้ยาแก้ไอก่อนฟัง",
          "ให้ผู้ป่วยหายใจทางปากลึกๆ",
          "ให้ผู้ป่วยดื่มน้ำก่อนฟัง",
        ],
        correctAnswers: [0, 2],
      },
      {
        id: "pre2-q9",
        type: "single",
        question: "เสียง Wheezing ที่ได้ยินทั้งหายใจเข้าและออก บ่งบอกถึง?",
        options: [
          "ทางเดินหายใจตีบรุนแรง",
          "เสมหะอุดตันเล็กน้อย",
          "เยื่อหุ้มปอดอักเสบ",
          "ปอดแฟบบางส่วน",
        ],
        correctAnswers: [0],
      },
      {
        id: "pre2-q10",
        type: "single",
        question: "ข้อใดเป็นลักษณะเฉพาะของเสียง Pleural friction rub?",
        options: [
          "ได้ยินชัดที่ยอดปอด",
          "หายไปเมื่อไอ",
          "ได้ยินทั้งหายใจเข้าและออก และไม่หายไปเมื่อไอ",
          "ได้ยินเฉพาะช่วงหายใจออก",
        ],
        correctAnswers: [2],
      },
    ],
  },
];

export const postTestSets: ExamSet[] = [
  {
    id: 1,
    examType: "posttest",
    questions: [
      {
        id: "post1-q1",
        type: "single",
        question: "เสียง Vesicular breath sound ปกติได้ยินที่บริเวณใด?",
        options: [
          "เฉพาะบริเวณ Trachea",
          "ทั่วทั้งปอดทั้ง 2 ข้าง",
          "เฉพาะยอดปอด",
          "เฉพาะฐานปอดด้านหลัง",
        ],
        correctAnswers: [1],
      },
      {
        id: "post1-q2",
        type: "single",
        question: "เสียง Fine crackles มีลักษณะเสียงอย่างไร?",
        options: [
          "เสียงหวีดแหลม",
          "เสียงกรอบแกรบเบาๆ คล้ายเสียงผมถูกัน",
          "เสียงกรนเสียงต่ำ",
          "เสียงเสียดสีคล้ายถูหนัง",
        ],
        correctAnswers: [1],
      },
      {
        id: "post1-q3",
        type: "multiple",
        question: "ภาวะใดบ้างที่พบเสียง Wheezing? (เลือก 2 ข้อ)",
        options: ["โรคหืด (Asthma)", "เยื่อหุ้มปอดอักเสบ", "COPD", "ปอดแฟบ"],
        correctAnswers: [0, 2],
      },
      {
        id: "post1-q4",
        type: "single",
        question: "เสียง Stridor เป็นสัญญาณของภาวะใด?",
        options: [
          "การอุดกั้นทางเดินหายใจส่วนบน",
          "ปอดบวมน้ำ",
          "ถุงลมโป่งพอง",
          "เยื่อหุ้มปอดมีน้ำ",
        ],
        correctAnswers: [0],
      },
      {
        id: "post1-q5",
        type: "multiple",
        question:
          "การพยาบาลผู้ป่วยที่มีเสียง Coarse crackles มีอะไรบ้าง? (เลือก 3 ข้อ)",
        options: [
          "กระตุ้นให้ไอและหายใจลึก",
          "จำกัดสารน้ำอย่างเคร่งครัด",
          "จัดท่าระบายเสมหะ",
          "ดูดเสมหะเมื่อจำเป็น",
          "ให้ผู้ป่วยนอนราบ",
        ],
        correctAnswers: [0, 2, 3],
      },
      {
        id: "post1-q6",
        type: "single",
        question: "เสียง Rhonchi จะหายไปได้เมื่อ?",
        options: [
          "ผู้ป่วยนอนราบ",
          "ผู้ป่วยไอเอาเสมหะออก",
          "ผู้ป่วยหายใจลึก",
          "ไม่สามารถหายไปได้",
        ],
        correctAnswers: [1],
      },
      {
        id: "post1-q7",
        type: "single",
        question: "ด้านใดของ Stethoscope ที่ใช้ฟังเสียงปอด?",
        options: [
          "ด้าน Bell",
          "ด้าน Diaphragm",
          "ใช้ได้ทั้งสองด้าน",
          "ขึ้นกับชนิดของ Stethoscope",
        ],
        correctAnswers: [1],
      },
      {
        id: "post1-q8",
        type: "multiple",
        question: "ข้อใดเป็นเสียงปอดที่ผิดปกติ? (เลือก 2 ข้อ)",
        options: [
          "Vesicular",
          "Pleural friction rub",
          "Bronchovesicular",
          "Stridor",
        ],
        correctAnswers: [1, 3],
      },
      {
        id: "post1-q9",
        type: "single",
        question: "ผู้ป่วยปอดบวม (Pneumonia) มักได้ยินเสียงปอดชนิดใด?",
        options: ["Wheezing", "Stridor", "Crackles", "Pleural friction rub"],
        correctAnswers: [2],
      },
      {
        id: "post1-q10",
        type: "single",
        question: "การฟังเสียงปอดที่ถูกต้องควรฟังอย่างไร?",
        options: [
          "ฟังข้างเดียวจากบนลงล่าง",
          "ฟังเปรียบเทียบซ้าย-ขวาในตำแหน่งเดียวกัน",
          "ฟังเฉพาะด้านหน้า",
          "ฟังเฉพาะด้านหลัง",
        ],
        correctAnswers: [1],
      },
    ],
  },
  {
    id: 2,
    examType: "posttest",
    questions: [
      {
        id: "post2-q1",
        type: "single",
        question: "เสียง Bronchovesicular breath sound ปกติได้ยินที่ตำแหน่งใด?",
        options: [
          "ทั่วทั้งปอด",
          "บริเวณ Angle of Louis และระหว่างสะบัก",
          "บริเวณรักแร้",
          "บริเวณ Trachea เท่านั้น",
        ],
        correctAnswers: [1],
      },
      {
        id: "post2-q2",
        type: "single",
        question: "เสียงปอดที่เกิดจากเยื่อหุ้มปอดเสียดสีกัน คือ?",
        options: ["Wheezing", "Crackles", "Pleural friction rub", "Rhonchi"],
        correctAnswers: [2],
      },
      {
        id: "post2-q3",
        type: "multiple",
        question:
          "การพยาบาลผู้ป่วยที่มีเสียง Wheezing มีอะไรบ้าง? (เลือก 2 ข้อ)",
        options: [
          "ให้ยาขยายหลอดลม (Bronchodilator)",
          "จำกัดการเคลื่อนไหว",
          "สอนวิธีใช้ Inhaler อย่างถูกต้อง",
          "ให้นอนราบ",
        ],
        correctAnswers: [0, 2],
      },
      {
        id: "post2-q4",
        type: "single",
        question: "เสียง Coarse crackles พบมากในผู้ป่วยภาวะใด?",
        options: [
          "โรคหืด",
          "ปอดบวมและหลอดลมอักเสบ",
          "เยื่อหุ้มปอดอักเสบ",
          "ปอดแฟบ",
        ],
        correctAnswers: [1],
      },
      {
        id: "post2-q5",
        type: "multiple",
        question:
          "ภาวะฉุกเฉินที่ต้องเตรียมอุปกรณ์ Intubation set มีอะไรบ้าง? (เลือก 3 ข้อ)",
        options: [
          "ได้ยินเสียง Stridor",
          "ได้ยินเสียง Fine crackles",
          "มี SpO2 ต่ำกว่า 90%",
          "ได้ยินเสียง Rhonchi",
          "มีอาการหายใจลำบากรุนแรง",
        ],
        correctAnswers: [0, 2, 4],
      },
      {
        id: "post2-q6",
        type: "single",
        question:
          "ผู้ป่วยภาวะหัวใจวาย (Heart failure) มักได้ยินเสียงปอดชนิดใด?",
        options: [
          "Wheezing",
          "Fine crackles ที่ฐานปอดทั้ง 2 ข้าง",
          "Stridor",
          "Pleural friction rub",
        ],
        correctAnswers: [1],
      },
      {
        id: "post2-q7",
        type: "single",
        question: "ท่าที่เหมาะสมสำหรับการฟังเสียงปอดคือ?",
        options: [
          "นอนคว่ำ",
          "นั่งตัวตรงหรือเอนไปข้างหน้าเล็กน้อย",
          "นอนตะแคงซ้าย",
          "ยืนตรง",
        ],
        correctAnswers: [1],
      },
      {
        id: "post2-q8",
        type: "multiple",
        question:
          "เสียงหายใจปกติ (Normal breath sounds) มีกี่ชนิด? (เลือก 2 ข้อ)",
        options: ["Vesicular", "Wheezing", "Bronchovesicular", "Crackles"],
        correctAnswers: [0, 2],
      },
      {
        id: "post2-q9",
        type: "single",
        question: "เสียง Diminished breath sound อาจพบในภาวะใด?",
        options: [
          "โรคหืดกำเริบรุนแรง",
          "หลอดลมอักเสบเฉียบพลัน",
          "ลมรั่วในช่องเยื่อหุ้มปอด (Pneumothorax)",
          "กรดไหลย้อน",
        ],
        correctAnswers: [2],
      },
      {
        id: "post2-q10",
        type: "single",
        question: "การพยาบาลผู้ป่วยเยื่อหุ้มปอดอักเสบที่สำคัญที่สุดคือ?",
        options: [
          "ให้นอนหงาย",
          "จัดท่านอนตะแคงข้างที่เจ็บและให้ยาแก้ปวด",
          "จำกัดสารน้ำ",
          "ดูดเสมหะทุก 2 ชั่วโมง",
        ],
        correctAnswers: [1],
      },
    ],
  },
];

/** Helper: get pre-test set by ID (1 or 2) */
export function getPreTestSet(setId: number): ExamSet {
  return preTestSets.find((s) => s.id === setId)!;
}

/** Helper: get post-test set by ID (same number as pre-test) */
export function getPostTestSet(setId: number): ExamSet {
  return postTestSets.find((s) => s.id === setId)!;
}
