/** Answered and correct counts for a set of lesson question ids. */
export function lessonScore(scores: Record<string, number>, ids: string[]) {
  const answered = ids.filter((id) => scores[`q:${id}`] !== undefined);
  const correct = answered.filter((id) => scores[`q:${id}`] === 1);
  return { answered: answered.length, correct: correct.length, total: ids.length };
}
