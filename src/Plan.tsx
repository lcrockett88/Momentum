import Timeline from "./components/Timeline";
import BottomNav from "./components/BottomNav";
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

  return (
    <div className="page">

      <header className="home-header">
        <h1>Plan</h1>

        <button className="day-pill">
          Workday
        </button>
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
