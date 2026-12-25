import { useState } from "react";
import "./styles.css";

const startingTasks = [
  {
    id: 1,
    title: "Coffee + collagen",
    subtitle: "Morning routine",
    done: false,
  },
  {
    id: 2,
    title: "Protein-focused meal",
    subtitle: "Nutrition goal",
    done: false,
  },
  {
    id: 3,
    title: "Walk 30 minutes",
    subtitle: "Movement",
    done: false,
  },
  {
    id: 4,
    title: "Wind down",
    subtitle: "9 PM routine",
    done: false,
  },
];


export default function App() {

  const [tasks, setTasks] = useState(startingTasks);


  function toggleTask(id:number){

    setTasks(
      tasks.map(task =>
        task.id === id
          ? {...task, done: !task.done}
          : task
      )
    );

  }


  const completed =
    tasks.filter(task => task.done).length;


  const score =
    Math.round(
      (completed / tasks.length) * 100
    );


  return (

    <div className="app">

      <header className="header">

        <h1>Momentum</h1>

        <p>
          Good morning, Lisa 🌿
        </p>

      </header>


      <section className="card score-card">

        <div className="circle">

          {score}%

        </div>


        <h2>
          Today's Momentum
        </h2>


        <p>
          Small actions. Stronger days.
        </p>

      </section>


      <section className="card">

        <h2>
          Today's Flow
        </h2>


        {tasks.map(task => (

          <div

            key={task.id}

            className={
              task.done
              ? "task completed"
              : "task"
            }

            onClick={() =>
              toggleTask(task.id)
            }

          >

            <strong>
              {task.done ? "✓ " : "○ "}
              {task.title}
            </strong>

            <small>
              {task.subtitle}
            </small>

          </div>

        ))}


      </section>


      <section className="card">

        <h2>
          Quick Add
        </h2>


        <button>
          + Log Food
        </button>


        <button>
          + Log Walk
        </button>


        <button>
          + Workout
        </button>


      </section>


      <nav className="nav">

        <span className="active">
          Today
        </span>

        <span>
          Nutrition
        </span>

        <span>
          Move
        </span>

        <span>
          Health
        </span>

        <span>
          Progress
        </span>

      </nav>


    </div>

  );

}
