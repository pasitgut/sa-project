"use client";

import Navbar from "@/components/layout/Navbar";
import StageDiagnosis from "@/components/simulation/StageDiagnosis";
import StageOrdering from "@/components/simulation/StageOrdering";
import StageSuccess from "@/components/simulation/StageSuccess";
import { scenariosData } from "@/data/scenarios";
import { useAuth } from "@/hooks/useAuth";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useScenario } from "@/hooks/useScenario"; // 👈 เพิ่ม
import ProtectedRoute from "@/components/layout/ProtectedRoute";

export default function SimulationPage() {
  const router = useRouter();
  const { id } = useParams();
  const { profile } = useAuth();

  const setScenarioId = useScenario((state) => state.setScenarioId);
  const resetScenario = useScenario((state) => state.resetScenario);

  const [stage, setStage] = useState(1);

  const scenarioId = Number(id);
  const scenario = scenariosData[scenarioId - 1];

  // ✅ set scenario id ตอน mount
  useEffect(() => {
    if (!scenarioId) return;

    resetScenario(); // กัน state ค้างจากรอบก่อน
    setScenarioId(String(scenario.id));
  }, [scenarioId]);

  // ตรวจ pre-test
  useEffect(() => {
    if (!profile) return;

    if (!profile.preTestCompleted) {
      router.push("/");
    }
  }, [profile]);

  return (
    <ProtectedRoute>
      <div
        className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-fixed relative overflow-hidden font-sans flex flex-col"
        style={{ backgroundImage: "url('/assets/background.png')" }}
      >
        <Navbar />

        <div className="flex-1 overflow-y-auto container mx-auto mt-25 px-4 lg:px-20 content-center">
          {stage === 1 && (
            <StageDiagnosis scenario={scenario} onNext={() => setStage(2)} />
          )}

          {stage === 2 && (
            <StageOrdering scenario={scenario} onNext={() => setStage(3)} onPrev={() => setStage(1)} />
          )}

          {stage === 3 && <StageSuccess scenario={scenario} />}
        </div>
      </div>
    </ProtectedRoute>
  );
}
