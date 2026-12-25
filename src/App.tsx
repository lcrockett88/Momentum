import "./styles.css";

export default function App() {

  return (
    <div className="app">

      <div className="header">
        <h1>Momentum</h1>
        <p>Small actions. Stronger days.</p>
      </div>


      <div className="card score-card">

        <div className="circle">
          0%
        </div>

        <h2>Today's Momentum</h2>

        <p>
          Start your day one step at a time.
        </p>

      </div>


      <div className="card">

        <h2>
          Today's Flow
        </h2>

        <div className="task">
          ☕ Coffee + collagen
        </div>

        <div className="task">
          🚶 Walk 30 minutes
        </div>

        <div className="task">
          💪 Strength or mobility
        </div>

        <div className="task">
          🌙 Wind down
        </div>

      </div>


    </div>
  );
}
