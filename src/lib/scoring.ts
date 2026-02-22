import { ExamAnswer, Question } from "@/types";

export function calculateQuestionScore(
  question: Question,
  answer: ExamAnswer,
): number {
  if (question.type === "single") {
    if (
      answer.selectedAnswers.length === 1 &&
      answer.selectedAnswers[0] === question.correctAnswers[0]
    ) {
      return 1;
    }
    return 0;
  }

  const totalCorrect = question.correctAnswers.length;
  if (totalCorrect === 0) return 0;

  const pointPerCorrect = 1 / totalCorrect;
  let score = 0;
  for (const selected of answer.selectedAnswers) {
    if (question.correctAnswers.includes(selected)) {
      score += pointPerCorrect;
    }
  }

  return score;
}

export function calculateTotalScore(
  questions: Question[],
  answers: ExamAnswer[],
): number {
  let total = 0;
  for (const question of questions) {
    const answer = answers.find((a) => a.questionId === question.id);
    if (answer) {
      total += calculateQuestionScore(question, answer);
    }
  }

  return parseFloat(total.toFixed(2));
}
