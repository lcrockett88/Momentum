import "./styles.css";

export default function App() {
  return (
    <div className="app">

      <header className="header">
        <h1>Momentum</h1>
        <p>Good morning, Lisa 🌿</p>
      </header>


      <section className="card score-card">

        <div className="circle">
          <span>72%</span>
        </div>

        <h2>Today's Momentum</h2>

        <p>
          Small actions. Stronger days.
        </p>

      </section>


      <section className="card">

        <h2>Next Up</h2>

        <div className="task">
          ☕ Coffee + collagen
          <small>Morning routine</small>
        </div>


        <div className="task">
          🍽 Protein-focused meal
          <small>Nutrition goal</small>
        </div>


        <div className="task">
          🚶 Walk 30 minutes
          <small>Movement</small>
        </div>


        <div className="task">
          🌙 Wind down
          <small>9 PM routine</small>
        </div>

      </section>


      <section className="card">

        <h2>Quick Add</h2>

        <button>
          + Log Food
        </button>

        <button>
          + Log Walk
        </button>

        <button>
          + Workout
        </button>

      </section>


      <nav className="nav">

        <span className="active">
          Today
        </span>

        <span>
          Nutrition
        </span>

        <span>
          Move
        </span>

        <span>
          Health
        </span>

        <span>
          Progress
        </span>

      </nav>


    </div>
  );
}
