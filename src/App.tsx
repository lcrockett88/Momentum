import { useEffect, useState } from "react";
import "./styles.css";

import Card from "./components/Card";
import ProgressRing from "./components/ProgressRing";
import TaskCard from "./components/TaskCard";

import {
  defaultTasks,
  quickFoods,
  goals,
  emptyHealth,
  emptyMovement,
} from "./data";


export default function App() {

  const [tab, setTab] = useState("Today");


  const today =
    new Date().toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
      }
    );


  const [tasks, setTasks] = useState(() => {

    const saved =
      localStorage.getItem("momentumTasks");

    return saved
      ? JSON.parse(saved)
      : defaultTasks;

  });



  const [foods, setFoods] = useState(() => {

    const saved =
      localStorage.getItem("momentumFoods");

    return saved
      ? JSON.parse(saved)
      : [];

  });



  const [movement, setMovement] = useState(() => {

    const saved =
      localStorage.getItem("movement");

    return saved
      ? JSON.parse(saved)
      : emptyMovement;

  });



  const [health, setHealth] = useState(() => {

    const saved =
      localStorage.getItem("health");

    return saved
      ? JSON.parse(saved)
      : emptyHealth;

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



  useEffect(() => {

    localStorage.setItem(
      "movement",
      JSON.stringify(movement)
    );

  }, [movement]);



  useEffect(() => {

    localStorage.setItem(
      "health",
      JSON.stringify(health)
    );

  }, [health]);



  function toggleTask(id:number){

    setTasks(
      tasks.map(task =>
        task.id === id
        ? {
            ...task,
            done: !task.done,
          }
        : task
      )
    );

  }



  function addFood(food:any){

    setFoods([
      ...foods,
      food,
    ]);

  }



  function removeFood(index:number){

    setFoods(
      foods.filter(
        (_, i) => i !== index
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


  const sugar =
    foods.reduce(
      (sum, food) =>
        sum + food.sugar,
      0
    );


  const score =
    Math.min(
      100,
      Math.round(
        (completed / tasks.length * 30) +
        (protein / goals.protein * 30) +
        (movement.walkMinutes / goals.walkMinutes * 25) +
        (health.energy / 3 * 15)
      )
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
              Your daily wellness score
            </p>

          </div>


          <ProgressRing
            value={score}
          />

        </div>

      </Card>



      <Card>

        <h2>
          Today's Snapshot
        </h2>


        <div className="task completed">
          🍗 {protein}g protein
        </div>

        <div className="task">
          🔥 {calories} calories
        </div>

        <div className="task">
          🚶 {movement.walkMinutes} minute walk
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
          Fuel your body intentionally.
        </p>

      </header>



      <Card>

        <h2>
          Today's Nutrition
        </h2>


        <div className="task completed">
          🔥 {calories} / {goals.calories} calories
        </div>


        <div className="task completed">
          🍗 {protein} / {goals.protein}g protein
        </div>


        <div className="task">
          🍬 {sugar}g sugar
        </div>


      </Card>



      <Card>

        <h2>
          Add Food
        </h2>


        {quickFoods.map(food => (

          <button
            key={food.name}
            onClick={() =>
              addFood(food)
            }
          >
            + {food.name}
          </button>

        ))}


      </Card>



      <Card>

        <h2>
          Food Log
        </h2>


        {foods.map((food,index)=>(

          <div
            className="task completed"
            key={index}
          >

            <strong>
              {food.name}
            </strong>

            <small>
              {food.calories} cal • {food.protein}g protein
            </small>


            <button
              onClick={() =>
                removeFood(index)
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
          Movement
        </h2>


        <div className="task">
          🚶 Walk: {movement.walkMinutes} minutes
        </div>


        <button
          onClick={() =>
            setMovement({
              ...movement,
              walkMinutes:
                movement.walkMinutes + 5
            })
          }
        >
          + Add 5 Minutes
        </button>


        <div
          className={
            movement.strength
            ? "task completed"
            : "task"
          }

          onClick={() =>
            setMovement({
              ...movement,
              strength:
                !movement.strength
            })
          }
        >
          💪 Strength
        </div>


        <div
          className={
            movement.mobility
            ? "task completed"
            : "task"
          }

          onClick={() =>
            setMovement({
              ...movement,
              mobility:
                !movement.mobility
            })
          }
        >
          🧘 Mobility
        </div>


      </Card>

      )}



      {tab === "Health" && (

      <Card>

        <h2>
          Daily Check-In
        </h2>


        <div className="task">
          ⚡ Energy: {health.energy}/3
        </div>


        <div className="task">
          😊 Mood: {health.mood}/3
        </div>


        <div className="task">
          🌙 Sleep: {health.sleep}/3
        </div>


        <textarea
          placeholder="How are you feeling today?"
          value={health.notes}
          onChange={(e)=>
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
          🌿 Momentum: {score}%
        </div>


        <div className="task">
          🍗 Protein Goal
        </div>


        <div className="task">
          🚶 Movement Goal
        </div>


      </Card>

      )}



      <nav className="nav">

        {[
          "Today",
          "Nutrition",
          "Move",
          "Health",
          "Progress",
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
