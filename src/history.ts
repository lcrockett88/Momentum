export type DayHistory = {
  date: string;
  score: number;
  calories: number;
  protein: number;
  sugar: number;
  walkMinutes: number;
  habitsCompleted: number;
};


export const emptyHistory: DayHistory[] = [];
