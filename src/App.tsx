import { useEffect, useState } from "react";
import "./styles.css";

import Card from "./components/Card";
import ProgressRing from "./components/ProgressRing";
import TaskCard from "./components/TaskCard";

const foods = [
  { name: "Coffee + collagen", calories: 80, protein: 10, sugar: 4 },
  { name: "G2G Protein Bar", calories: 300, protein: 18, sugar: 13 },
  { name: "String Cheese", calories: 80, protein: 7, sugar: 0 },
  { name: "PB Sandwich", calories: 350, protein: 14, sugar: 8 },
  { name: "Greek Yogurt Drink", calories: 170, protein: 20, sugar: 8 },
];

const habitsStart = [
  {
    id: 1,
    title: "Coffee + collagen",
    subtitle: "Morning routine",
    done: false,
  },
  {
    id: 2,
    title: "Hit protein goal",
    subtitle: "Nutrition focus",
    done: false,
  },
  {
    id: 3,
    title: "Move your body",
    subtitle: "30 minute walk",
    done: false,
  },
  {
    id: 4,
    title: "Wind down",
    subtitle: "Evening routine",
    done: false,
  },
];

export default function App() {

  const [tab, setTab] = useState("Today");

  const [habits, setHabits] = useState(() =>
    JSON.parse(
      localStorage.getItem("habits") ||
      JSON.stringify(habitsStart)
    )
  );

  const [foodLog, setFoodLog] = useState(() =>
    JSON.parse(
      localStorage.getItem("foodLog") || "[]"
    )
  );

  const [walk, setWalk] = useState(() =>
    Number(localStorage.getItem("walk") || 0)
  );

  const [history, setHistory] = useState(() =>
    JSON.parse(
      localStorage.getItem("history") || "[]"
    )
  );

  const [strength, setStrength] = useState(false);
  const [mobility, setMobility] = useState(false);

  const [health, setHealth] = useState({
    energy: 3,
    mood: 3,
    sleep: 3,
    notes: "",
  });


  useEffect(() => {
    localStorage.setItem(
      "habits",
      JSON.stringify(habits)
    );
  }, [habits]);


  useEffect(() => {
    localStorage.setItem(
      "foodLog",
      JSON.stringify(foodLog)
    );
  }, [foodLog]);


  useEffect(() => {
    localStorage.setItem(
      "walk",
      String(walk)
    );
  }, [walk]);


  useEffect(() => {
    localStorage.setItem(
      "history",
      JSON.stringify(history)
    );
  }, [history]);


  const date =
    new Date().toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
      }
    );


  const completed =
    habits.filter(
      h => h.done
    ).length;


  const calories =
    foodLog.reduce(
      (a:any,b:any) => a + b.calories,
      0
    );


  const protein =
    foodLog.reduce(
      (a:any,b:any) => a + b.protein,
      0
    );


  const sugar =
    foodLog.reduce(
      (a:any,b:any) => a + b.sugar,
      0
    );


  const score =
    Math.min(
      100,
      Math.round(
        (completed / 4 * 35) +
        (protein / 110 * 30) +
        (walk / 30 * 25) +
        (health.energy / 3 * 10)
      )
    );


  function toggleHabit(id:number) {

    setHabits(
      habits.map(h =>
        h.id === id
        ? {...h, done: !h.done}
        : h
      )
    );

  }


  function saveToday() {

    setHistory([
      ...history.filter(
        (h:any) =>
        h.date !== date
      ),
      {
        date,
        score,
        protein,
        calories,
        walk,
      }
    ]);

  }
    return (

    <div className="app">


      {tab === "Today" && (

      <>

        <header className="header">

          <p>{date}</p>

          <h1>
            Good morning 🌿
          </h1>

          <p>
            Small actions. Stronger days.
          </p>

        </header>


        <Card>

          <div className="momentum-row">

            <div>

              <h2>
                Today's Momentum
              </h2>

              <p>
                Your wellness score
              </p>

            </div>

            <ProgressRing value={score}/>

          </div>

        </Card>



        <Card>

          <h2>
            Today's Plan
          </h2>


          {habits.map(h => (

            <TaskCard

              key={h.id}

              title={h.title}

              subtitle={h.subtitle}

              done={h.done}

              onClick={() =>
                toggleHabit(h.id)
              }

            />

          ))}


        </Card>



        <Card>

          <h2>
            Today's Snapshot
          </h2>


          <div className="task">
            🍗 Protein
            <small>
              {protein}g
            </small>
          </div>


          <div className="task">
            🔥 Calories
            <small>
              {calories}
            </small>
          </div>


          <div className="task">
            🚶 Movement
            <small>
              {walk} minutes
            </small>
          </div>


          <button onClick={saveToday}>
            Save Today's Progress
          </button>


        </Card>


        <Card>

          <h2>
            Quick Add
          </h2>


          <button onClick={() => setTab("Nutrition")}>
            🥗 Add Food
          </button>


          <button onClick={() => setTab("Move")}>
            🚶 Add Movement
          </button>


          <button onClick={() => setTab("Health")}>
            💗 Check In
          </button>


        </Card>


      </>

      )}



      {tab === "Nutrition" && (

      <>

        <Card>

          <h2>
            Food
          </h2>


          <div className="task completed">
            🍗 {protein}g protein
          </div>


          <div className="task">
            🔥 {calories} calories
          </div>


          <div className="task">
            🍬 {sugar} sugar
          </div>


        </Card>


        <Card>

          <h2>
            Add Food
          </h2>


          {foods.map(food => (

            <button
              key={food.name}
              onClick={() =>
                setFoodLog([
                  ...foodLog,
                  food
                ])
              }
            >
              + {food.name}
            </button>

          ))}


        </Card>


        <Card>

          <h2>
            Today's Food Log
          </h2>


          {foodLog.map(
            (food:any,index:number) => (

            <div
              className="task completed"
              key={index}
            >

              {food.name}

              <small>
                {food.calories} cal • {food.protein}g protein
              </small>


              <button
                onClick={() =>
                  setFoodLog(
                    foodLog.filter(
                      (_:any,i:number) =>
                      i !== index
                    )
                  )
                }
              >
                Remove
              </button>


            </div>

          ))}


        </Card>


      </>

      )}



      {tab === "Move" && (

        <Card>

          <h2>
            Move
          </h2>


          <div className="task">
            🚶 Walk {walk} minutes
          </div>


          <button
            onClick={() =>
              setWalk(walk + 5)
            }
          >
            + Add 5 Minutes
          </button>


          <div
            className={
              strength
              ? "task completed"
              : "task"
            }
            onClick={() =>
              setStrength(!strength)
            }
          >
            💪 Strength
          </div>


          <div
            className={
              mobility
              ? "task completed"
              : "task"
            }
            onClick={() =>
              setMobility(!mobility)
            }
          >
            🧘 Mobility
          </div>


        </Card>

      )}



      {tab === "Health" && (

        <Card>

          <h2>
            Check In
          </h2>


          <div className="task">
            ⚡ Energy {health.energy}/3
          </div>


          <div className="task">
            😊 Mood {health.mood}/3
          </div>


          <div className="task">
            🌙 Sleep {health.sleep}/3
          </div>


          <textarea

            placeholder="How are you feeling today?"

            value={health.notes}

            onChange={(e) =>
              setHealth({
                ...health,
                notes:e.target.value
              })
            }

          />


        </Card>

      )}



      {tab === "Progress" && (

        <Card>

          <h2>
            Progress
          </h2>


          <div className="task completed">

            🌿 Today

            <small>
              {score}%
            </small>

          </div>


          <h3>
            Recent Days
          </h3>


          {history.map(
            (day:any,index:number)=>(

            <div
              className="task"
              key={index}
            >

              {day.date}

              <small>
                {day.score}% • {day.protein}g protein • {day.walk} min
              </small>

            </div>

          ))}


        </Card>

      )}



      <nav className="nav">

        {[
          "Today",
          "Nutrition",
          "Move",
          "Health",
          "Progress"
        ].map(item => (

          <span

            key={item}

            className={
              tab === item
              ? "active"
              : ""
            }

            onClick={() =>
              setTab(item)
            }

          >
            {item}

          </span>

        ))}

      </nav>


    </div>

  );

}
