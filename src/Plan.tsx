import Timeline from "./components/Timeline";
import useLocalStorage from "./hooks/useLocalStorage";

function Plan() {
  const [walkingGoal, setWalkingGoal] = useLocalStorage(
    "momentum-walking-goal",
    30
  );

  function adjustWalkingGoal(amount: number) {
    setWalkingGoal(
      Math.max(0, walkingGoal + amount)
    );
  }

  const today = new Date();

  const dateLabel = today.toLocaleDateString(
    "en-US",
    {
      weekday: "short",
      month: "short",
      day: "numeric",
    }
  );

  return (
    <div className="page">

      <header className="plan-header">
        <div>
          <h1>Plan</h1>
          <p>{dateLabel}</p>
        </div>
      </header>


      <section className="today-summary">

        <div>
          <span>Walking goal</span>
          <strong>
            {walkingGoal} min
          </strong>
        </div>


        <div className="goal-controls">

          <button
            onClick={() =>
              adjustWalkingGoal(-5)
            }
          >
            −
          </button>

          <button
            onClick={() =>
              adjustWalkingGoal(5)
            }
          >
            +
          </button>

        </div>

      </section>


      <h2 className="section-title">
        Today
      </h2>


      <Timeline />

    </div>
  );
}

export default Plan;
