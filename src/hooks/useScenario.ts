import { ScenarioResult } from "@/types";
import { create } from "zustand";

interface ScenarioState {
  scenarioId: string | null;
  activity1Answers: string[]; // ← เปลี่ยน

  activity2FirstOrder: string[];

  setScenarioId: (id: string) => void;
  setActivity1answer: (answer: string[]) => void;
  setActivity2Order: (order: string[]) => void;

  buildResult: () => ScenarioResult | null;
  resetScenario: () => void;
}

export const useScenario = create<ScenarioState>((set, get) => ({
  scenarioId: null,
  activity1Answers: [],
  activity2FirstOrder: [],

  setScenarioId: (id) => set({ scenarioId: id }),

  setActivity1answer: (answer) => set({ activity1Answers: answer }),

  setActivity2Order: (order) => set({ activity2FirstOrder: order }),

  buildResult: () => {
    const { scenarioId, activity1Answers, activity2FirstOrder } = get();

    if (!scenarioId) return null;
    if (activity1Answers.length === 0) return null;

    return {
      scenarioId,
      activity1Answers,
      activity2FirstOrder,
      completedAt: new Date(),
    };
  },

  resetScenario: () =>
    set({
      scenarioId: null,
      activity1Answers: [],
      activity2FirstOrder: [],
    }),
}));
