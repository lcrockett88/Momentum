export type Movement = {
  id: string;
  name: string;
  category: "Mobility" | "Strength" | "Walking" | "Recovery";
  duration: number;
  equipment: string[];
  description: string;
};

export const movementLibrary: Movement[] = [
  {
    id: "morning-reset",
    name: "Morning Reset",
    category: "Mobility",
    duration: 5,
    equipment: [],
    description: "Gentle full-body movement to start the day.",
  },
  {
    id: "desk-reset",
    name: "Desk Reset",
    category: "Mobility",
    duration: 10,
    equipment: [],
    description: "Mobility routine for sitting and desk work.",
  },
  {
    id: "hip-mobility",
    name: "Hip Mobility",
    category: "Mobility",
    duration: 10,
    equipment: [],
    description: "Hip and lower-body mobility routine.",
  },
  {
    id: "beginner-full-body",
    name: "Beginner Full Body",
    category: "Strength",
    duration: 30,
    equipment: [
      "3 lb dumbbells",
      "5 lb dumbbells",
      "8 lb dumbbells",
      "resistance bands",
    ],
    description: "Simple full-body strength workout.",
  },
  {
    id: "upper-body",
    name: "Upper Body",
    category: "Strength",
    duration: 20,
    equipment: [
      "dumbbells",
      "resistance bands",
    ],
    description: "Upper-body strength routine.",
  },
  {
    id: "walking-pad",
    name: "Walking Pad",
    category: "Walking",
    duration: 30,
    equipment: [
      "walking pad",
    ],
    description: "30-minute walking goal.",
  },
  {
    id: "recovery-flow",
    name: "Recovery Flow",
    category: "Recovery",
    duration: 15,
    equipment: [],
    description: "Gentle recovery movement.",
  },
];
