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
  const [tab, setTab] = useState("Today");

  const [tasks, setTasks] = useState(startingTasks);

  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  const completed =
    tasks.filter((task) => task.done).length;

  const score = Math.round(
    (completed / tasks.length) * 100
  );

  return (
    <div className="app">

      {tab === "Today" && (
        <>
          <header className="header">
            <h1>Momentum</h1>
            <p>Small actions. Stronger days.</p>
          </header>


          <section className="card score-card">

            <div className="momentum-row">

              <div className="momentum-text">

                <h2>
                  Today's Momentum
                </h2>

                <p>
                  Build your day one step at a time.
                </p>

              </div>


              <div className="circle">

                {score}%

              </div>

            </div>

          </section>


          <section className="card">

            <h2>
              Today's Flow
            </h2>


            {tasks.map((task) => (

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

        </>
      )}



      {tab === "Nutrition" && (
        <>
          <header className="header">
            <h1>Nutrition</h1>
            <p>Fuel your day with intention.</p>
          </header>


          <section className="card">

            <h2>
              Today's Goals
            </h2>


            <div className="task completed">

              <strong>
                🍗 Protein
              </strong>

              <small>
                82g / 110g
              </small>

            </div>


            <div className="task">

              <strong>
                🍬 Added Sugar
              </strong>

              <small>
                Keep it lower today
              </small>

            </div>


            <div className="task">

              <strong>
                🔎 Ingredient Quality
              </strong>

              <small>
                Focus on less processed choices
              </small>

            </div>

          </section>


          <section className="card">

            <h2>
              Quick Add
            </h2>

            <button>
              + Breakfast
            </button>

            <button>
              + Lunch
            </button>

            <button>
              + Snack
            </button>

          </section>

        </>
      )}



      {tab !== "Today" && tab !== "Nutrition" && (
        <section className="card">

          <h2>
            {tab}
          </h2>

          <p>
            Coming soon.
          </p>

        </section>
      )}



      <nav className="nav">

        {[
          "Today",
          "Nutrition",
          "Move",
          "Health",
          "Progress",
        ].map((item) => (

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
