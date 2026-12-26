import { Footprints } from "lucide-react";
import useLocalStorage from "./useLocalStorage";
import "./styles.css";

export default function Move() {
  const [walking, setWalking] = useLocalStorage<number>(
    "momentum-walking-minutes",
    0
  );

  return (
    <div className="app">

      <div className="header">
        <h1>Move</h1>
      </div>

      <div className="card">
        <div className="task movement-row">

          <div className="schedule-icon">
            <Footprints size={20} />
          </div>

          <div className="task-info">
            <strong>Walking Pad</strong>
            <small>Goal: 30 min</small>
          </div>

          <div className="movement-controls">

            <button
              aria-label="Decrease walking minutes"
              onClick={() =>
                setWalking(Math.max(0, walking - 5))
              }
            >
              -
            </button>

            <strong>
              {walking} min
            </strong>

            <button
              aria-label="Increase walking minutes"
              onClick={() =>
                setWalking(walking + 5)
              }
            >
              +
            </button>

          </div>

        </div>
      </div>

    </div>
  );
}
