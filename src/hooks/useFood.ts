import { useMemo, useState } from "react";
import { foods } from "../data/foods";

export interface Meal {
  name: string;
  items: string[];
}

export default function useFood() {
  const [meals, setMeals] = useState<Meal[]>([
    {
      name: "Breakfast",
      items: ["coffee-collagen"],
    },
    {
      name: "Lunch",
      items: [],
    },
    {
      name: "Dinner",
      items: [],
    },
    {
      name: "Snacks",
      items: [],
    },
  ]);

  function addFood(
    mealName: string,
    foodId: string
  ) {
    setMeals((current) =>
      current.map((meal) =>
        meal.name === mealName
          ? {
              ...meal,
              items: [...meal.items, foodId],
            }
          : meal
      )
    );
  }

  function removeFood(
    mealName: string,
    index: number
  ) {
    setMeals((current) =>
      current.map((meal) => {
        if (meal.name !== mealName) {
          return meal;
        }

        return {
          ...meal,
          items: meal.items.filter(
            (_, i) => i !== index
          ),
        };
      })
    );
  }

  const totals = useMemo(() => {
    let calories = 0;
    let protein = 0;
    let carbs = 0;
    let fat = 0;
    let sugar = 0;
    let fiber = 0;
    let fruitServings = 0;
    let vegetableServings = 0;
    let water = 0;
    let addedSugar = 0;

    meals.forEach((meal) => {
      meal.items.forEach((foodId) => {
        const food = foods.find(
          (f) => f.id === foodId
        );

        if (!food) return;

        calories += food.calories;
        protein += food.protein;
        carbs += food.carbs;
        fat += food.fat;
        sugar += food.sugar;
        fiber += food.fiber;
        fruitServings += food.fruitServings;
        vegetableServings += food.vegetableServings;
        water += food.water;
        addedSugar += food.addedSugar;
      });
    });

    return {
      calories,
      protein,
      carbs,
      fat,
      sugar,
      fiber,
      fruitServings,
      vegetableServings,
      water,
      addedSugar,
    };
  }, [meals]);

  return {
    meals,
    totals,
    addFood,
    removeFood,
  };
}
