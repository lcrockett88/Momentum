import { useEffect, useState } from "react";
import "./styles.css";

import Card from "./components/Card";
import ProgressRing from "./components/ProgressRing";
import TaskCard from "./components/TaskCard";

import {
  defaultTasks,
  quickFoods,
  goals,
} from "./data";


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
        : defaultTasks;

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



  const [walkMinutes, setWalkMinutes] =
    useState(() => {

      const saved =
        localStorage.getItem(
          "walkMinutes"
        );

      return saved
        ? Number(saved)
        : 0;

    });



  const [health, setHealth] =
    useState({

      energy: 3,
      mood: 3,
      sleep: 3,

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
      "walkMinutes",
      String(walkMinutes)
    );

  }, [walkMinutes]);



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



  function addFood(food:any){

    setFoods([
      ...foods,
      food
    ]);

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

        (completed / tasks.length * 40)

        +

        (protein / goals.protein * 25)

        +

        (walkMinutes / goals.walkMinutes * 25)

        +

        (health.energy / 3 * 10)

      )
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


{tab === "Today" &&

<>

<header className="header">

<p>{today}</p>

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


<ProgressRing value={score}/>


</div>

</Card>



<Card>

<h2>
Today's Summary
</h2>


<div className="task completed">

🌿 {completed} habits completed

</div>


<div className="task">

🍗 Protein

<small>
{protein}g / {goals.protein}g
</small>

</div>


<div className="task">

🚶 Walking

<small>
{walkMinutes} / {goals.walkMinutes} min
</small>

</div>


</div>

</Card>



<Card>

<h2>
Today's Flow
</h2>


{tasks.map(task =>

<TaskCard

key={task.id}

title={task.title}

subtitle={task.subtitle}

done={task.done}

onClick={() =>
toggleTask(task.id)
}

/>

)}


</Card>


</>

}



{tab === "Nutrition" &&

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
Today's Totals
</h2>


<div className="task completed">

🔥 Calories

<small>
{calories} / {goals.calories}
</small>

</div>


<div className="task completed">

🍗 Protein

<small>
{protein}g / {goals.protein}g
</small>

</div>


<div className="task">

🍬 Added Sugar

<small>
{sugar}g
</small>

</div>


</Card>



<Card>

<h2>
Quick Add Food
</h2>


{quickFoods.map(food =>

<button
key={food.name}
onClick={() =>
addFood(food)
}
>

+ {food.name}

</button>

)}


</Card>

</>

}



{tab === "Move" &&

<Card>

<h2>
Movement
</h2>


<div className="task">

🚶 Walk

<small>
{walkMinutes} minutes
</small>

</div>


<button
onClick={() =>
setWalkMinutes(
walkMinutes + 5
)
}
>

+ Add 5 Minutes

</button>


<div className="task">

💪 Strength

<small>
Coming next
</small>

</div>


</Card>

}



{tab === "Health" &&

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


</Card>

}



{tab === "Progress" &&

<Card>

<h2>
Progress
</h2>


<div className="task completed">

🌿 Momentum Score

<small>
{score}%
</small>

</div>


<div className="task">

🍗 Protein Goal

<small>
{protein >= goals.protein
? "Complete"
: "Keep going"}
</small>

</div>


<div className="task">

🚶 Walking Goal

<small>
{walkMinutes >= goals.walkMinutes
? "Complete"
: "Keep going"}
</small>

</div>


</Card>

}



<nav className="nav">

{[
"Today",
"Nutrition",
"Move",
"Health",
"Progress"
].map(item =>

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

)}

</nav>


</div>

);

}
