import { useEffect, useState } from "react";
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


  const [tasks, setTasks] = useState(() => {

    const saved =
      localStorage.getItem("momentumTasks");

    return saved
      ? JSON.parse(saved)
      : startingTasks;

  });


  useEffect(() => {

    localStorage.setItem(
      "momentumTasks",
      JSON.stringify(tasks)
    );

  }, [tasks]);



  function toggleTask(id:number) {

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
    tasks.filter(task => task.done).length;


  const score =
    Math.round(
      (completed / tasks.length) * 100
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

        </>

      )}



      {tab === "Nutrition" && (

        <section className="card">

          <h2>
            Nutrition
          </h2>

          <p>
            Track protein, calories, sugar, and food quality here.
          </p>

        </section>

      )}



      {tab === "Progress" && (

        <section className="card">

          <h2>
            Weekly Progress
          </h2>


          <div className="task completed">

            🌿 Momentum

            <small>
              {score}% today
            </small>

          </div>


          <div className="task">

            🚶 Movement

            <small>
              Walking and workouts
            </small>

          </div>


          <div className="task">

            🍗 Nutrition

            <small>
              Protein consistency
            </small>

          </div>


        </section>

      )}



      {tab !== "Today" &&
       tab !== "Nutrition" &&
       tab !== "Progress" && (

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
