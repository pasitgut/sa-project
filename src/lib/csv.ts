/**
 * CSV Export Utilities — Detailed version
 */

import { preTestSets, postTestSets } from "@/data/exam-sets";
import { scenariosData } from "@/data/scenarios";

// ===== Survey Questions (from servey/page.tsx) =====

export const confidenceQuestions = [
    "จัดท่าผู้ป่วยเพื่อฟังเสียงปอด",
    "ระบุตำแหน่งการฟังเสียงปอดแต่ละตำแหน่งได้อย่างถูกต้อง",
    "แยกแยะเสียงปอดปกติกับเสียงผิดปกติ",
    "ตัดสินใจในการให้การพยาบาลจากผลการฟังเสียงปอด",
    "รายงานผลการฟังเสียงปอดอย่างถูกต้อง",
];

export const satisfactionQuestions = [
    "เนื้อหามีความสอดคล้องกับวัตถุประสงค์",
    "เนื้อหามีความเหมาะสมกับระดับผู้เรียน",
    "เนื้อหามีความถูกต้อง กระชับ ชัดเจน ครอบคลุม และเข้าใจง่าย",
    "เนื้อหามีความน่าสนใจ และกระตุ้นการเรียนรู้",
    "ลำดับเนื้อหาและแบบฝึกได้เหมาะสม",
    "การใช้งานเว็บไซต์เกมสะดวก และง่ายต่อการเรียนรู้ และสามารถนำไปใช้ประโยชน์ได้",
    "ภาพกราฟฟิกที่ใช้มีความน่าสนใจ เข้าใจง่าย",
    "ออกแบบหน้าจอเหมาะสม ง่ายต่อใช้ สัดส่วนเหมาะสมสวยงาม",
    "ขนาดตัวอักษร ชัดเจน สวยงาม อ่านง่ายเหมาะสมกับผู้เรียน",
    "ท่านมีความพึงพอใจในภาพรวมต่อเว็บไซต์เกม Lung Sounds Tutor อยู่ในระดับใด",
];

// ===== Helpers =====

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function escapeCSV(value: any): string {
    if (value === null || value === undefined) return "";
    const str = String(value);
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
        return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatTimestamp(value: any): string {
    if (!value) return "";
    if (value?.seconds) {
        return new Date(value.seconds * 1000).toLocaleString("th-TH");
    }
    if (value instanceof Date) {
        return value.toLocaleString("th-TH");
    }
    return String(value);
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function exportToCSV(data: Record<string, any>[], filename: string) {
    if (data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csvRows = [
        headers.map(escapeCSV).join(","),
        ...data.map((row) => headers.map((h) => escapeCSV(row[h])).join(",")),
    ];

    const bom = "\uFEFF";
    const csvString = bom + csvRows.join("\n");
    const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `${filename}.csv`;
    link.click();
    URL.revokeObjectURL(url);
}

// ===== Users CSV =====

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatUsersForCSV(users: Record<string, any>[]) {
    return users.map((u) => ({
        UID: u.uid ?? "",
        ชื่อ: u.displayName ?? "",
        อีเมล: u.email ?? "",
        ชั้นปี: u.year ?? "",
        "Pre-test เสร็จ": u.preTestCompleted ? "ใช่" : "ไม่",
        "Pre-test Set": u.preTestSetId ?? "",
        "Pre-test คะแนน": u.preTestScore ?? "",
        "Simulation เสร็จ": u.simulationCompleted ? "ใช่" : "ไม่",
        "Post-test เสร็จ": u.postTestCompleted ? "ใช่" : "ไม่",
        "Post-test คะแนน": u.postTestScore ?? "",
        "Survey เสร็จ": u.surveyCompleted ? "ใช่" : "ไม่",
        "Certificate Unlocked": u.certificateUnlocked ? "ใช่" : "ไม่",
        สร้างเมื่อ: formatTimestamp(u.createdAt),
        อัปเดตเมื่อ: formatTimestamp(u.updatedAt),
    }));
}

// ===== Survey CSV — with actual question text as columns =====

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatSurveyResultsForCSV(results: Record<string, any>[], users: Record<string, any>[]) {
    const userMap = new Map(users.map((u) => [u.uid ?? u.docId, u]));

    return results.map((r) => {
        const user = userMap.get(r.docId);
        const row: Record<string, string | number> = {
            อีเมล: user?.email ?? r.docId ?? "",
            ชื่อ: user?.displayName ?? "",
        };

        // Confidence questions
        confidenceQuestions.forEach((q, i) => {
            row[`[ความมั่นใจ] ${q}`] = Array.isArray(r.confidence) ? (r.confidence[i] ?? "") : "";
        });

        // Satisfaction questions
        satisfactionQuestions.forEach((q, i) => {
            row[`[ความพึงพอใจ] ${q}`] = Array.isArray(r.satisfaction) ? (r.satisfaction[i] ?? "") : "";
        });

        row["ข้อเสนอแนะ"] = r.comment ?? "";
        row["เสร็จเมื่อ"] = formatTimestamp(r.completedAt);

        return row;
    });
}

// ===== Exam CSV — with question text, user answers, correct answers =====

function getExamSet(docId: string) {
    const isPretest = docId.includes("pretest");
    const sets = isPretest ? preTestSets : postTestSets;
    // Try to find the matching set; fall back to set 1
    return { sets, isPretest };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatExamResultsForCSV(results: Record<string, any>[], users: Record<string, any>[]) {
    const userMap = new Map(users.map((u) => [u.uid ?? u.docId, u]));

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rows: Record<string, any>[] = [];

    for (const r of results) {
        const docId = String(r.docId ?? "");
        // docId format: uid_pretest or uid_posttest
        const uid = docId.replace(/_pretest$/, "").replace(/_posttest$/, "");
        const user = userMap.get(uid);
        const { sets, isPretest } = getExamSet(docId);
        const examType = isPretest ? "Pre-test" : "Post-test";

        // Find the correct set
        const setId = r.setId ?? 1;
        const examSet = sets.find((s) => s.id === setId) ?? sets[0];
        const answers: { questionId: string; selectedAnswers: number[] }[] = r.answers ?? [];

        for (const question of (examSet?.questions ?? [])) {
            const userAnswer = answers.find((a) => a.questionId === question.id);
            const selectedIndexes = userAnswer?.selectedAnswers ?? [];
            const selectedLabels = selectedIndexes.map((i: number) => question.options[i]).join(", ");
            const correctLabels = question.correctAnswers.map((i) => question.options[i]).join(", ");
            const isCorrect =
                JSON.stringify([...selectedIndexes].sort()) ===
                JSON.stringify([...question.correctAnswers].sort());

            rows.push({
                อีเมล: user?.email ?? uid,
                ชื่อ: user?.displayName ?? "",
                ประเภท: examType,
                "Set ID": setId,
                "คะแนนรวม": r.score ?? "",
                ข้อที่: question.id,
                คำถาม: question.question,
                "คำตอบที่เลือก": selectedLabels || "(ไม่ได้ตอบ)",
                "เฉลย": correctLabels,
                "ถูก/ผิด": userAnswer ? (isCorrect ? "✓ ถูก" : "✗ ผิด") : "ไม่ได้ตอบ",
                เสร็จเมื่อ: formatTimestamp(r.completedAt),
            });
        }
    }

    return rows;
}

// ===== Simulation CSV — with scenario details, diagnosis, ordering =====

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function formatSimulationResultsForCSV(results: Record<string, any>[], users: Record<string, any>[]) {
    const userMap = new Map(users.map((u) => [u.uid ?? u.docId, u]));
    const scenarioMap = new Map(scenariosData.map((s) => [s.id, s]));

    return results.map((r) => {
        const user = userMap.get(r.docId);
        const scenario = scenarioMap.get(r.scenarioId);

        const correctDiagnosisLabels = scenario
            ? scenario.correctDiagnosis.map((i) => scenario.diagnosisOptions[i]).join(", ")
            : "";

        const userDiagnosisLabels = Array.isArray(r.activity1Answers)
            ? r.activity1Answers.join(", ")
            : "";

        // activity2FirstOrder stores TEXT strings directly (not IDs)
        const orderItems = scenario?.orderingActivity?.items ?? [];
        const userOrderLabels = Array.isArray(r.activity2FirstOrder)
            ? r.activity2FirstOrder.join(" → ")
            : "";

        const correctOrderLabels = [...orderItems]
            .sort((a, b) => a.correctPosition - b.correctPosition)
            .map((it) => it.text)
            .join(" → ");

        return {
            อีเมล: user?.email ?? r.docId ?? "",
            ชื่อ: user?.displayName ?? "",
            "Scenario": scenario?.title ?? r.scenarioId ?? "",
            "Scenario Description": scenario?.description ?? "",
            "การวินิจฉัยที่เลือก": userDiagnosisLabels,
            "เฉลยการวินิจฉัย": correctDiagnosisLabels,
            "ลำดับการพยาบาล (ที่เลือก)": userOrderLabels,
            "ลำดับที่ถูกต้อง": correctOrderLabels,
            เสร็จเมื่อ: formatTimestamp(r.completedAt),
        };
    });
}
