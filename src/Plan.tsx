import Timeline from "./components/Timeline";

function Plan() {
  return (
    <div className="page">

      <div className="greeting-row">
        <div>
          <h1>Good Morning</h1>
          <p className="subtitle">
            Let’s build some momentum.
          </p>
        </div>

        <button className="day-pill">
          Workday
        </button>
      </div>

      <section className="goal-card">
        <div>
          <h3>Walking Pad</h3>
          <p>
            Daily movement goal
          </p>
        </div>

        <div className="goal-value">
          30 min
        </div>
      </section>


      <Timeline />

    </div>
  );
}

export default Plan;
