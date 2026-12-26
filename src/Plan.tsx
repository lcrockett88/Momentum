import Timeline from "./components/Timeline";
import BottomNav from "./components/BottomNav";

function Plan() {
  return (
    <div className="page">

      <header className="home-header">
        <h1>
          Good Morning
        </h1>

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

        <div className="goal-value">
          30 min
        </div>
      </section>


      <Timeline />


      <BottomNav />

    </div>
  );
}

export default Plan;
