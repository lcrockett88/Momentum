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
  },
  {
    id: 2,
    title: "Protein-focused meal",
    subtitle: "Nutrition goal",
  },
  {
    id: 3,
    title: "Walk 30 minutes",
    subtitle: "Movement goal",
  },
  {
    id: 4,
    title: "Wind down",
    subtitle: "9 PM routine",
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



  const score =
    Math.round(
      completed /
      tasks.length *
      100
    );



  const calories =
    foods.reduce(
      (total, food) =>
        total + food.calories,
      0
    );


  const protein =
    foods.reduce(
      (total, food) =>
        total + food.protein,
      0
    );


  return (

    <div className="app">


      {tab === "Today" && (

        <>

          <header className="header">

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
                value={score}
              />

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



        </>

      )}



      {tab === "Nutrition" && (

        <>

        <header className="header">

          <h1>
            Nutrition
          </h1>

          <p>
            Fuel your day with intention.
          </p>

        </header>


        <Card>

          <h2>
            Today's Summary
          </h2>


          <div className="task completed">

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
            Quick Add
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

        </>

      )}



      {tab === "Move" && (

        <Card>

          <h2>
            Movement
          </h2>

          <div className="task">
            🚶 Walk
            <small>
              30 minute goal
            </small>
          </div>


          <div className="task">
            💪 Strength
            <small>
              Mobility + resistance
            </small>
          </div>


        </Card>

      )}



      {tab === "Health" && (

        <Card>

          <h2>
            Daily Check-In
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
              {score}% today
            </small>

          </div>


          <div className="task">

            🥗 Protein consistency

          </div>


          <div className="task">

            🚶 Movement streak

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
