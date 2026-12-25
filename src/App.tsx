import { useEffect, useState } from "react";
import "./styles.css";

import Card from "./components/Card";
import ProgressRing from "./components/ProgressRing";
import TaskCard from "./components/TaskCard";


const dailyTasks = [
  {
    id: 1,
    title: "Coffee + collagen",
    subtitle: "Morning routine",
    category: "health",
  },
  {
    id: 2,
    title: "Protein-focused meal",
    subtitle: "Nutrition goal",
    category: "nutrition",
  },
  {
    id: 3,
    title: "Walk 30 minutes",
    subtitle: "Movement goal",
    category: "movement",
  },
  {
    id: 4,
    title: "Wind down",
    subtitle: "9 PM routine",
    category: "health",
  },
];


const foodOptions = [
  {
    name: "Coffee + collagen",
    calories: 80,
    protein: 10,
    sugar: 4,
  },
  {
    name: "G2G Protein Bar",
    calories: 300,
    protein: 18,
    sugar: 13,
  },
  {
    name: "String Cheese",
    calories: 80,
    protein: 7,
    sugar: 0,
  },
];


export default function App() {

  const [tab, setTab] =
    useState("Today");


  const [tasks, setTasks] =
    useState(() => {

      const saved =
        localStorage.getItem(
          "momentumTasks"
        );

      return saved
        ? JSON.parse(saved)
        : dailyTasks.map(task => ({
            ...task,
            done:false,
          }));

    });



  const [foods, setFoods] =
    useState(() => {

      const saved =
        localStorage.getItem(
          "momentumFoods"
        );

      return saved
        ? JSON.parse(saved)
        : [];

    });



  useEffect(() => {

    localStorage.setItem(
      "momentumTasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);



  useEffect(() => {

    localStorage.setItem(
      "momentumFoods",
      JSON.stringify(foods)
    );

  }, [foods]);



  function toggleTask(id:number){

    setTasks(
      tasks.map(task =>
        task.id === id
        ? {
            ...task,
            done: !task.done
          }
        : task
      )
    );

  }



  const completed =
    tasks.filter(
      task => task.done
    ).length;


  const calories =
    foods.reduce(
      (sum, food) =>
        sum + food.calories,
      0
    );


  const protein =
    foods.reduce(
      (sum, food) =>
        sum + food.protein,
      0
    );



  const nutritionScore =
    Math.min(
      protein / 110 * 25,
      25
    );


  const habitScore =
    (completed / tasks.length) * 25;


  const momentumScore =
    Math.round(
      nutritionScore +
      habitScore +
      (completed >= 3 ? 25 : 10) +
      (completed >= 4 ? 25 : 10)
    );


  const today =
    new Date().toLocaleDateString(
      "en-US",
      {
        weekday:"long",
        month:"long",
        day:"numeric"
      }
    );



  return (

    <div className="app">


      {tab === "Today" && (

      <>

        <header className="header">

          <p>
            {today}
          </p>

          <h1>
            Momentum
          </h1>

          <p>
            Small actions. Stronger days.
          </p>

        </header>



        <Card>

          <div className="momentum-row">

            <div className="momentum-text">

              <h2>
                Today's Momentum
              </h2>

              <p>
                Build your day one step at a time.
              </p>

            </div>


            <ProgressRing
              value={momentumScore}
            />

          </div>

        </Card>



        <Card>

          <h2>
            Today's Summary
          </h2>


          <div className="task completed">

            ✓ {completed} habits completed

          </div>


          <div className="task">

            🍗 Protein

            <small>
              {protein}g / 110g
            </small>

          </div>


          <div className="task">

            🔥 Calories

            <small>
              {calories} / 1700
            </small>

          </div>


        </Card>



        <Card>

          <h2>
            Today's Flow
          </h2>


          {tasks.map(task => (

            <TaskCard

              key={task.id}

              title={task.title}

              subtitle={task.subtitle}

              done={task.done}

              onClick={() =>
                toggleTask(task.id)
              }

            />

          ))}


        </Card>



        <Card>

          <h2>
            Quick Add
          </h2>


          <button>
            + Food
          </button>

          <button>
            + Walk
          </button>

          <button>
            + Workout
          </button>

          <button>
            + Check-in
          </button>


        </Card>


      </>

      )}



      {tab === "Nutrition" && (

        <Card>

          <h2>
            Nutrition
          </h2>


          {foodOptions.map(food => (

            <button
              key={food.name}
              onClick={() =>
                setFoods([
                  ...foods,
                  food
                ])
              }
            >

              + {food.name}

            </button>

          ))}

        </Card>

      )}



      {tab === "Move" && (

        <Card>

          <h2>
            Movement
          </h2>

          <div className="task">
            🚶 Walk 30 minutes
          </div>

          <div className="task">
            💪 Strength or mobility
          </div>

        </Card>

      )}



      {tab === "Health" && (

        <Card>

          <h2>
            Health Check-In
          </h2>

          <div className="task">
            ⚡ Energy
          </div>

          <div className="task">
            😊 Mood
          </div>

          <div className="task">
            🌙 Sleep
          </div>

        </Card>

      )}



      {tab === "Progress" && (

        <Card>

          <h2>
            Progress
          </h2>

          <div className="task completed">

            🌿 Momentum

            <small>
              {momentumScore}% today
            </small>

          </div>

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
