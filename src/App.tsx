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


const foods = [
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
  {
    name: "PB Sandwich",
    calories: 350,
    protein: 14,
    sugar: 8,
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



  const [foodsLogged, setFoodsLogged] = useState(() => {

    const saved =
      localStorage.getItem("momentumFoods");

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
      JSON.stringify(foodsLogged)
    );

  }, [foodsLogged]);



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



  function addFood(food:any) {

    setFoodsLogged([
      ...foodsLogged,
      food
    ]);

  }



  const completed =
    tasks.filter(task => task.done).length;


  const score =
    Math.round(
      (completed / tasks.length) * 100
    );


  const calories =
    foodsLogged.reduce(
      (sum:any, food:any) =>
        sum + food.calories,
      0
    );


  const protein =
    foodsLogged.reduce(
      (sum:any, food:any) =>
        sum + food.protein,
      0
    );


  const sugar =
    foodsLogged.reduce(
      (sum:any, food:any) =>
        sum + food.sugar,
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

        <>

        <header className="header">

          <h1>
            Nutrition
          </h1>

          <p>
            Fuel your day with intention.
          </p>

        </header>



        <section className="card">

          <h2>
            Today's Nutrition
          </h2>


          <div className="task completed">

            🔥 Calories

            <small>
              {calories} / 1700
            </small>

          </div>


          <div className="task completed">

            🍗 Protein

            <small>
              {protein}g / 110g
            </small>

          </div>


          <div className="task">

            🍬 Added Sugar

            <small>
              {sugar}g
            </small>

          </div>


        </section>



        <section className="card">

          <h2>
            Quick Add
          </h2>


          {foods.map(food => (

            <button
              key={food.name}
              onClick={() =>
                addFood(food)
              }
            >

              + {food.name}

            </button>

          ))}


        </section>



        <section className="card">

          <h2>
            Logged Today
          </h2>


          {foodsLogged.map((food:any, index:number) => (

            <div
              className="task completed"
              key={index}
            >

              {food.name}

              <small>
                {food.calories} cal • {food.protein}g protein
              </small>

            </div>

          ))}


        </section>

        </>

      )}



      {tab === "Progress" && (

        <section className="card">

          <h2>
            Weekly Progress
          </h2>

          <p>
            Your trends will appear here.
          </p>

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
