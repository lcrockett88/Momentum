import { useMemo, useState } from "react";
import {
  Check,
  Coffee,
  Moon,
  Sun,
  Footprints,
  Utensils,
} from "lucide-react";

import {
  defaultVacation,
  defaultWeekend,
  defaultWorkday,
} from "./routines";

import type { Routine } from "./routines";
import "./styles.css";


export default function Plan() {
  const today = new Date();

  const day = today.getDay();

  const defaultMode =
    day === 0 || day === 6 ? "Weekend" : "Workday";


  const [mode, setMode] =
    useState(defaultMode);

  const [completed, setCompleted] =
    useState<number[]>([]);



  const routine: Routine = useMemo(() => {
    if (mode === "Vacation") return defaultVacation;
    if (mode === "Weekend") return defaultWeekend;
    return defaultWorkday;
  }, [mode]);



  function toggleTask(id: number) {
    setCompleted((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }



  function getIcon(category: string) {
    switch(category) {
      case "Move":
        return <Footprints size={18} />;

      case "Nutrition":
        return <Coffee size={18} />;

      case "Health":
        return <Moon size={18} />;

      default:
        return <Sun size={18} />;
    }
  }



  const nextTask =
    routine.items.find(
      (item) =>
        !completed.includes(item.id)
    );



  return (
    <div className="app">


      <div className="header">

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >

          <h1>
            Good morning
          </h1>


          <button
            className="routine-pill"
            onClick={() =>
              setMode(
                mode === "Workday"
                  ? "Weekend"
                  : mode === "Weekend"
                  ? "Vacation"
                  : "Workday"
              )
            }
          >
            {mode}
          </button>

        </div>


        <p>
          {today.toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>

      </div>




      {nextTask && (

        <div className="next-card">

          <small>
            Next
          </small>

          <strong>
            {nextTask.title}
          </strong>

          <span>
            {nextTask.time}
          </span>

        </div>

      )}






      <div className="card">

        <h2>
          Today
        </h2>


        {routine.items
          .filter(
            (item) =>
              item.enabled
          )
          .map((item) => {

            const done =
              completed.includes(item.id);


            return (

              <div
                key={item.id}
                className={`task ${
                  done ? "completed" : ""
                }`}
                onClick={() =>
                  toggleTask(item.id)
                }
              >

                <div className="schedule-icon">

                  {done
                    ? <Check size={18}/>
                    : getIcon(item.category)
                  }

                </div>


                <div>

                  <strong>
                    {item.title}
                  </strong>

                  <small>
                    {item.time}
                  </small>

                </div>


              </div>

            );

          })}


      </div>





      <div className="card">

        <h2>
          Food
        </h2>


        <div className="task">

          <div className="schedule-icon">
            <Utensils size={18}/>
          </div>


          <div>
            <strong>
              Log meals
            </strong>

            <small>
              Track calories, protein, sugar
            </small>
          </div>


        </div>

      </div>





      <div className="card">

        <h2>
          Movement
        </h2>


        <div className="task">

          <div className="schedule-icon">
            <Footprints size={18}/>
          </div>


          <div>

            <strong>
              Walking pad
            </strong>

            <small>
              + Add movement
            </small>

          </div>

        </div>


      </div>


    </div>
  );
}