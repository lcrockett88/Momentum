import { Camera, Search, Plus, Trash2 } from "lucide-react";
import ProgressBar from "./ProgressBar";
import "./styles.css";

export default function Food() {
  const meals = [
    {
      name: "Breakfast",
      items: ["Coffee + Collagen"],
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
  ];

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
          current={82}
          goal={110}
          unit="g"
        />

        <ProgressBar
          label="Calories"
          current={1240}
          goal={1700}
          unit=""
        />

        <ProgressBar
          label="Sugar"
          current={32}
          goal={50}
          unit="g"
        />

      </div>


      <div className="card">

        <h2>Add Food</h2>

        <button>
          <Camera size={18} />
          &nbsp; Take Photo
        </button>

        <button>
          <Search size={18} />
          &nbsp; Search Food
        </button>

        <button>
          <Plus size={18} />
          &nbsp; Add Manually
        </button>

      </div>


      <div className="card">

        <h2>Meals</h2>

        {meals.map((meal) => (

          <div key={meal.name}>

            <div className="task">
              <strong>{meal.name}</strong>
            </div>


            {meal.items.length > 0 ? (

              meal.items.map((food) => (
                <div className="task" key={food}>

                  <div>
                    {food}
                  </div>

                  <Trash2
                    size={17}
                    style={{
                      marginLeft: "auto",
                      color: "#7a817d"
                    }}
                  />

                </div>
              ))

            ) : (

              <div className="task">
                <span style={{color:"#7a817d"}}>
                  Not logged
                </span>

                <Trash2
                  size={17}
                  style={{
                    marginLeft: "auto",
                    color:"#7a817d"
                  }}
                />

              </div>

            )}

          </div>

        ))}

      </div>

    </div>
  );
}
