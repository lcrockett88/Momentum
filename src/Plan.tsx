import { useMemo, useState } from "react";
import { Check, Coffee, Dumbbell, Moon, Sun, Walk } from "lucide-react";
import {
  defaultVacation,
  defaultWeekend,
  defaultWorkday,
  Routine,
} from "./routines";

import "./styles.css";

export default function Plan() {
  const today = new Date();

  const day = today.getDay();

  const defaultMode =
    day === 0 || day === 6 ? "Weekend" : "Workday";

  const [mode, setMode] = useState(defaultMode);

  const [completed, setCompleted] = useState<number[]>([]);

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
    switch (category) {
      case "Move":
        return <Walk size={20} />;
      case "Nutrition":
        return <Coffee size={20} />;
      case "Health":
        return <Moon size={20} />;
      default:
        return <Sun size={20} />;
    }
  }

  return (
    <div className="app">

      <div className="header">
        <h1>Good morning</h1>
        <p>
          {today.toLocaleDateString(undefined, {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="card">
        <h2>{mode}</h2>

        <div className="mode-buttons">
          {["Workday", "Weekend", "Vacation"].map((item) => (
            <button
              key={item}
              className={mode === item ? "selected" : ""}
              onClick={() => setMode(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>


      <div className="card">
        <h2>Today's Plan</h2>

        {routine.items
          .filter((item) => item.enabled)
          .map((item) => {
            const done = completed.includes(item.id);

            return (
              <div
                key={item.id}
                className={`task ${done ? "completed" : ""}`}
                onClick={() => toggleTask(item.id)}
              >

                <div className="schedule-icon">
                  {done ? <Check size={20} /> : getIcon(item.category)}
                </div>

                <div>
                  <strong>{item.title}</strong>
                  <small>{item.time}</small>
                </div>

              </div>
            );
          })}

      </div>

    </div>
  );
}
