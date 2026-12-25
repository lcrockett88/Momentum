import { ChartNoAxesCombined, Footprints, Beef, CheckCircle } from "lucide-react";
import "./styles.css";

export default function Progress() {
  return (
    <div className="app">

      <div className="header">
        <h1>Progress</h1>
        <p>Your bigger picture</p>
      </div>


      <div className="card">
        <h2>This Week</h2>

        <div className="task">
          <div className="schedule-icon">
            <CheckCircle size={20} />
          </div>

          <div>
            <strong>Consistency</strong>
            <small>Habits completed</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Footprints size={20} />
          </div>

          <div>
            <strong>Movement</strong>
            <small>Walking + workouts</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Beef size={20} />
          </div>

          <div>
            <strong>Protein</strong>
            <small>Weekly average</small>
          </div>
        </div>

      </div>


      <div className="card">

        <h2>Trends</h2>

        <div className="task">
          <div className="schedule-icon">
            <ChartNoAxesCombined size={20} />
          </div>

          <div>
            <strong>Coming Soon</strong>
            <small>
              Charts, patterns, and insights
            </small>
          </div>
        </div>

      </div>

    </div>
  );
}
