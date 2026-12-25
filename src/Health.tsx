import { Battery, Moon, Smile, NotebookPen } from "lucide-react";
import "./styles.css";

export default function Health() {
  return (
    <div className="app">

      <div className="header">
        <h1>Health</h1>
        <p>Notice patterns, support your day</p>
      </div>


      <div className="card">
        <h2>Daily Check-In</h2>

        <div className="task">
          <div className="schedule-icon">
            <Battery size={20} />
          </div>

          <div>
            <strong>Energy</strong>
            <small>How do you feel today?</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Smile size={20} />
          </div>

          <div>
            <strong>Mood</strong>
            <small>Track your overall mood</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Moon size={20} />
          </div>

          <div>
            <strong>Sleep</strong>
            <small>Quality and duration</small>
          </div>
        </div>

      </div>


      <div className="card">

        <h2>Notes</h2>

        <div className="task">
          <div className="schedule-icon">
            <NotebookPen size={20} />
          </div>

          <div>
            <strong>Daily Notes</strong>
            <small>Anything you want to remember</small>
          </div>
        </div>

      </div>

    </div>
  );
}
