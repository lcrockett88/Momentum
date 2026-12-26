export type FoodItem = {
  id: string;
  name: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Snack" | "Drink";
  calories: number;
  protein: number;
  addedSugar?: number;
  notes?: string;
};

export const foodLibrary: FoodItem[] = [
  {
    id: "coffee-collagen",
    name: "Coffee + Collagen",
    category: "Drink",
    calories: 120,
    protein: 10,
    addedSugar: 5,
    notes: "Coffee with creamer and collagen",
  },
  {
    id: "protein-yogurt-drink",
    name: "Protein Yogurt Drink",
    category: "Breakfast",
    calories: 170,
    protein: 20,
    addedSugar: 10,
    notes: "Quick protein option",
  },
  {
    id: "pb-sandwich",
    name: "Peanut Butter Sandwich",
    category: "Lunch",
    calories: 400,
    protein: 15,
    addedSugar: 5,
    notes: "Easy meal option",
  },
  {
    id: "g2g-bar",
    name: "Protein Bar",
    category: "Snack",
    calories: 300,
    protein: 18,
    addedSugar: 12,
    notes: "Quick grab-and-go snack",
  },
  {
    id: "eggs-toast",
    name: "Eggs + Toast",
    category: "Breakfast",
    calories: 300,
    protein: 18,
    addedSugar: 2,
    notes: "Simple breakfast",
  },
  {
    id: "chicken-dinner",
    name: "Chicken Dinner",
    category: "Dinner",
    calories: 550,
    protein: 40,
    addedSugar: 0,
    notes: "Protein-focused dinner template",
  },
];
