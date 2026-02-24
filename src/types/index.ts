import { Timestamp } from "firebase/firestore";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  year: number | null;
  preTestCompleted: boolean;
  preTestSetId: number | null;
  perTestScore: number | null;
  simulationCompleted: boolean;
  postTestCompleted: boolean;
  postTestScore: number | null;
  certificateUnlocked: boolean | null;
  certificatedAt: Timestamp;
  surveyCompleted: boolean | null;
  createdAt: Date;
  updatedAt: Date;
}

export type QuestionType = "single" | "multiple";

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options: string[];
  correctAnswers: number[];
}

export interface ExamSet {
  id: number;
  examType: "pretest" | "posttest";
  questions: Question[];
}

export interface ExamAnswer {
  questionId: string;
  selectedAnswers: number[];
}

export interface ExamResult {
  setId: number;
  answers: ExamAnswer[];
  score: number;
  completedAt: Date;
}

export interface LungSound {
  id: string;
  name: string;
  nameEn: string;
  description: string;
  audioUrl: string;
  isNormal: boolean;
  nursingActivities: string[];
}

export interface SimulationScenario {
  id: string;
  title: string;
  des: string;
  description: string;
  question: string;
  images: {
    patient: string;
    info: string;
    success: string;
  };

  draggableItems: DraggableItem;
  droppableZones: DroppableZone[];

  diagnosisOptions: string[];
  correctDiagnosis: number[];

  orderingActivity: OrderingActivity;
}

export interface DraggableItem {
  id: string;
  label: string;
}

export interface DroppableZone {
  id: string;
  label: string;
  /** Position as percentage (0–100) relative to the actual rendered image size */
  position: { x: number; y: number };
  audioUrl: string;
}

export interface OrderingActivity {
  instruction: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: string;
  text: string;
  correctPosition: number;
}

export interface ScenarioResult {
  scenarioId: string;
  activity1Answers: string[];
  activity2FirstOrder: string[];
  completedAt: Date;
}
