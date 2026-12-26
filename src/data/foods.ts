export interface Food {
  id: string;
  name: string;
  serving: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  favorite?: boolean;
}

export const foods: Food[] = [
  {
    id: "coffee-collagen",
    name: "Coffee + Collagen",
    serving: "1 mug",
    calories: 45,
    protein: 10,
    carbs: 0,
    fat: 0,
    sugar: 0,
    favorite: true,
  },
  {
    id: "g2g-bar",
    name: "G2G Peanut Butter Chocolate Chip Bar",
    serving: "1 bar",
    calories: 300,
    protein: 18,
    carbs: 25,
    fat: 15,
    sugar: 8,
    favorite: true,
  },
  {
    id: "pb-sandwich",
    name: "Peanut Butter Sandwich",
    serving: "1 sandwich",
    calories: 410,
    protein: 16,
    carbs: 36,
    fat: 22,
    sugar: 8,
    favorite: true,
  },
  {
    id: "string-cheese",
    name: "String Cheese",
    serving: "1 stick",
    calories: 80,
    protein: 7,
    carbs: 1,
    fat: 6,
    sugar: 1,
    favorite: true,
  },
  {
    id: "cashews",
    name: "Salted Cashews",
    serving: "1 oz",
    calories: 160,
    protein: 5,
    carbs: 9,
    fat: 13,
    sugar: 2,
    favorite: true,
  },
  {
    id: "greek-yogurt",
    name: "Greek Yogurt",
    serving: "1 bottle",
    calories: 170,
    protein: 20,
    carbs: 8,
    fat: 3,
    sugar: 7,
    favorite: false,
  },
  {
    id: "chicken-breast",
    name: "Chicken Breast",
    serving: "4 oz",
    calories: 187,
    protein: 35,
    carbs: 0,
    fat: 4,
    sugar: 0,
    favorite: false,
  },
  {
    id: "broccoli",
    name: "Broccoli",
    serving: "1 cup",
    calories: 35,
    protein: 3,
    carbs: 7,
    fat: 0,
    sugar: 2,
    favorite: false,
  },
];
