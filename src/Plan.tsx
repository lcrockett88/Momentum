import { useState } from "react";
import Timeline from "./components/Timeline";
import BottomNav from "./components/BottomNav";
import useLocalStorage from "./hooks/useLocalStorage";
import { DayMode } from "./data/routines";

function Plan() {
  const [walkingGoal, setWalkingGoal] = useLocalStorage(
    "momentum-walking-goal",
    30
  );

  const [mode, setMode] = useLocalStorage<DayMode>(
    "momentum-day-mode",
    "Workday"
  );

  const [showModes, setShowModes] = useState(false);

  function adjustWalkingGoal(amount: number) {
    setWalkingGoal(
      Math.max(0, walkingGoal + amount)
    );
  }

  return (
    <div className="page">

      <header className="home-header">

        <h1>
          Plan
        </h1>

        <div>
          <button
            className="day-pill"
            onClick={() =>
              setShowModes(!showModes)
            }
          >
            {mode}
          </button>


          {showModes && (
            <div className="menu-options">

              {(
                [
                  "Workday",
                  "Weekend",
                  "Vacation",
                ] as DayMode[]
              ).map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setMode(option);
                    setShowModes(false);
                  }}
                >
                  {option}
                </button>
              ))}

            </div>
          )}

        </div>

      </header>


      <section className="goal-card">

        <div>
          <h3>
            Walking Pad
          </h3>

          <p>
            Daily goal
          </p>
        </div>


        <div className="goal-controls">

          <button
            onClick={() =>
              adjustWalkingGoal(-5)
            }
          >
            −
          </button>


          <span>
            {walkingGoal} min
          </span>


          <button
            onClick={() =>
              adjustWalkingGoal(5)
            }
          >
            +
          </button>

        </div>

      </section>


      <Timeline />


      <BottomNav />

    </div>
  );
}

export default Plan;
