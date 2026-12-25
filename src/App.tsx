import { useEffect, useState } from "react";
import "./styles.css";

import Card from "./components/Card";
import ProgressRing from "./components/ProgressRing";
import TaskCard from "./components/TaskCard";

const schedules = {
  Workday: [
    { time: "6:00 AM", title: "Wake up", icon: "sun" },
    { time: "6:05 AM", title: "Mobility", icon: "move" },
    { time: "6:15 AM", title: "Walking pad (30 min)", icon: "walk" },
    { time: "6:45 AM", title: "Shower + get ready", icon: "check" },
    { time: "7:05 AM", title: "Coffee + collagen", icon: "coffee" },
    { time: "7:30 AM", title: "Work", icon: "briefcase" },
    { time: "12:00 PM", title: "Lunch + protein", icon: "food" },
    { time: "5:00 PM", title: "Dinner", icon: "food" },
    { time: "7:00 PM", title: "Workout / mobility", icon: "move" },
    { time: "9:30 PM", title: "Wind down", icon: "moon" },
    { time: "10:00 PM", title: "Bed", icon: "sleep" },
  ],

  Weekend: [
    { time: "7:00 AM", title: "Wake up", icon: "sun" },
    { time: "Morning", title: "Coffee + collagen", icon: "coffee" },
    { time: "Morning", title: "Movement", icon: "walk" },
    { time: "Afternoon", title: "Personal time", icon: "sparkle" },
    { time: "5:00 PM", title: "Dinner", icon: "food" },
    { time: "Evening", title: "Relax + reset", icon: "moon" },
  ],

  Vacation: [
    { time: "Morning", title: "Slow start", icon: "sun" },
    { time: "Morning", title: "Coffee + collagen", icon: "coffee" },
    { time: "Day", title: "Today's plans", icon: "sparkle" },
    { time: "Meals", title: "Enjoy + fuel", icon: "food" },
    { time: "Evening", title: "Wind down", icon: "moon" },
  ],
};


const foods = [
  {
    name:"Coffee + collagen",
    calories:80,
    protein:10,
    sugar:4,
  },
  {
    name:"G2G Protein Bar",
    calories:300,
    protein:18,
    sugar:13,
  },
  {
    name:"String Cheese",
    calories:80,
    protein:7,
    sugar:0,
  },
  {
    name:"PB Sandwich",
    calories:350,
    protein:14,
    sugar:8,
  },
];


export default function App(){

const [tab,setTab]=useState("Plan");

const [mode,setMode]=useState(
  localStorage.getItem("mode") || "Workday"
);

const [schedule,setSchedule]=useState(
  JSON.parse(
    localStorage.getItem("schedule") || "{}"
  )
);

const [foodLog,setFoodLog]=useState(
  JSON.parse(
    localStorage.getItem("foodLog") || "[]"
  )
);

const [history,setHistory]=useState(
  JSON.parse(
    localStorage.getItem("history") || "[]"
  )
);


const [walk,setWalk]=useState(
 Number(localStorage.getItem("walk") || 0)
);


const [health,setHealth]=useState({
 energy:3,
 mood:3,
 sleep:3,
 notes:""
});


useEffect(()=>{
 localStorage.setItem(
  "mode",
  mode
 );
},[mode]);


useEffect(()=>{
 localStorage.setItem(
  "schedule",
  JSON.stringify(schedule)
 );
},[schedule]);


useEffect(()=>{
 localStorage.setItem(
  "foodLog",
  JSON.stringify(foodLog)
 );
},[foodLog]);


useEffect(()=>{
 localStorage.setItem(
  "history",
  JSON.stringify(history)
 );
},[history]);


useEffect(()=>{
 localStorage.setItem(
  "walk",
  String(walk)
 );
},[walk]);


const today =
new Date().toLocaleDateString(
"en-US",
{
 weekday:"long",
 month:"long",
 day:"numeric"
});


const todaySchedule =
schedules[mode as keyof typeof schedules];


const calories =
foodLog.reduce(
(a:any,b:any)=>a+b.calories,
0
);


const protein =
foodLog.reduce(
(a:any,b:any)=>a+b.protein,
0
);


const completed =
todaySchedule.filter(
(item:any,index:number)=>
schedule[index]
).length;


const score =
Math.min(
100,
Math.round(
completed /
todaySchedule.length *
100
)
);


function toggleSchedule(index:number){

setSchedule({
 ...schedule,
 [index]:!schedule[index]
});

}


function saveDay(){

setHistory([
 ...history.filter(
 (h:any)=>h.date!==today
 ),
 {
 date:today,
 score,
 protein,
 calories,
 walk
 }
]);

}
  return (

<div className="app">


{tab === "Plan" && (

<>

<header className="header">

<p>{today}</p>

<h1>
{mode}
</h1>

<p>
What's next?
</p>

</header>



<Card>

<h2>
Schedule
</h2>


<div className="mode-buttons">

{["Workday","Weekend","Vacation"].map(item=>(

<button

key={item}

onClick={()=>{

setMode(item);

setSchedule({});

}}

className={
mode===item
?"selected"
:""
}

>

{item}

</button>

))}

</div>


</Card>



<Card>

{todaySchedule.map(
(item:any,index:number)=>(

<div
key={index}
className={
schedule[index]
?"task completed"
:"task"
}

onClick={()=>
toggleSchedule(index)
}

>

<strong>
{item.time}
</strong>


<span>
{item.title}
</span>


</div>

))}


</Card>



<Card>

<h2>
Today's Snapshot
</h2>


<div className="task">

Protein

<small>
{protein}g
</small>

</div>


<div className="task">

Calories

<small>
{calories}
</small>

</div>


<div className="task">

Movement

<small>
{walk} minutes
</small>

</div>


<button onClick={saveDay}>
Save Today
</button>


</Card>


</>

)}



{tab === "Food" && (

<>

<Card>

<h2>
Food
</h2>


<div className="task">

Protein

<small>
{protein}g
</small>

</div>


<div className="task">

Calories

<small>
{calories}
</small>

</div>


</Card>



<Card>

<h2>
Add Food
</h2>


{foods.map(food=>(

<button

key={food.name}

onClick={()=>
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
Today's Log
</h2>


{foodLog.map(
(food:any,index:number)=>(

<div
className="task completed"
key={index}
>

<strong>
{food.name}
</strong>


<small>
{food.calories} calories • {food.protein}g protein
</small>


<button

onClick={()=>
setFoodLog(
foodLog.filter(
(_:any,i:number)=>
i!==index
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

Walking Pad

<small>
{walk} minutes
</small>

</div>


<button
onClick={()=>
setWalk(walk+5)
}
>
+ 5 minutes
</button>


</Card>

)}



{tab === "Health" && (

<Card>

<h2>
Check In
</h2>


<div className="task">

Energy

<small>
{health.energy}/3
</small>

</div>


<div className="task">

Mood

<small>
{health.mood}/3
</small>

</div>


<div className="task">

Sleep

<small>
{health.sleep}/3
</small>

</div>


<textarea

placeholder="Notes"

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

Momentum

<small>
{score}%
</small>

</div>


<h3>
History
</h3>


{history.map(
(day:any,index:number)=>(

<div
className="task"
key={index}
>

{day.date}

<small>
{day.score}% • {day.protein}g protein
</small>

</div>

))}


</Card>

)}



<nav className="nav">

{[
"Plan",
"Food",
"Move",
"Health",
"Progress"
].map(item=>(

<span

key={item}

className={
tab===item
?"active"
:""
}

onClick={()=>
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
