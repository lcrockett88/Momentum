import { useState } from "react";
import { Trash2 } from "lucide-react";
import ProgressBar from "./ProgressBar";
import FoodLibrary from "./components/FoodLibrary";
import useFood from "./hooks/useFood";
import { foods } from "./data/foods";
import "./styles.css";

export default function Food() {
  const {
    meals,
    totals,
    addFood,
    removeFood,
  } = useFood();

  const [selectedFood, setSelectedFood] = useState<string | null>(null);

  return (
    <div className="app">

      <div className="header">
        <h1>Food</h1>
        <p>Fuel your body</p>
      </div>


      <div className="card">
        <h2>Today's Nutrition</h2>

        <ProgressBar
          label="Protein"
          current={totals.protein}
          goal={110}
          unit="g"
        />

        <ProgressBar
          label="Calories"
          current={totals.calories}
          goal={1700}
          unit=""
        />

        <ProgressBar
          label="Sugar"
          current={totals.sugar}
          goal={50}
          unit="g"
        />
      </div>


      <div className="card">
        <h2>Meals</h2>

        {meals.map((meal) => (
          <div key={meal.name}>

            <div className="task">
              <strong>{meal.name}</strong>
            </div>

            {meal.items.length > 0 ? (
              meal.items.map((foodId, index) => {
                const food = foods.find(
                  (item) => item.id === foodId
                );

                if (!food) return null;

                return (
                  <div
                    className="task"
                    key={`${foodId}-${index}`}
                  >
                    <div>
                      {food.name}
                    </div>

                    <Trash2
                      size={17}
                      style={{
                        marginLeft: "auto",
                        color: "#7a817d",
                        cursor: "pointer",
                      }}
                      onClick={() =>
                        removeFood(
                          meal.name,
                          index
                        )
                      }
                    />
                  </div>
                );
              })
            ) : (
              <div className="task">
                <span
                  style={{
                    color: "#7a817d",
                  }}
                >
                  Not logged
                </span>
              </div>
            )}

          </div>
        ))}
      </div>


      <FoodLibrary
        onSelect={(id) =>
          setSelectedFood(id)
        }
      />


      {selectedFood && (
        <div className="card">

          <h2>Add to meal</h2>

          {meals.map((meal) => (
            <button
              key={meal.name}
              onClick={() => {
                addFood(
                  meal.name,
                  selectedFood
                );

                setSelectedFood(null);
              }}
            >
              {meal.name}
            </button>
          ))}

        </div>
      )}

    </div>
  );
}
