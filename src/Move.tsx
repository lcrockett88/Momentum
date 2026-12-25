import { useState } from "react";
import { Dumbbell, Play, StretchHorizontal, Footprints } from "lucide-react";
import ProgressBar from "./ProgressBar";
import "./styles.css";

export default function Move() {

  const [walking, setWalking] = useState(0);
  const walkingGoal = 30;

  const [mobility, setMobility] = useState(0);
  const mobilityGoal = 10;


  return (
    <div className="app">

      <div className="header">
        <h1>Move</h1>
        <p>Movement that supports your day</p>
      </div>


      <div className="card">

        <h2>Today's Movement</h2>

        <ProgressBar
          label="Walking Pad"
          current={walking}
          goal={walkingGoal}
          unit=" min"
        />

        <div className="task">

          <div className="schedule-icon">
            <Footprints size={20} />
          </div>

          <button
            onClick={() =>
              setWalking(Math.max(0, walking - 5))
            }
          >
            -
          </button>

          <strong>{walking} min</strong>

          <button
            onClick={() =>
              setWalking(Math.min(walkingGoal, walking + 5))
            }
          >
            +
          </button>

        </div>


        <ProgressBar
          label="Mobility"
          current={mobility}
          goal={mobilityGoal}
          unit=" min"
        />

        <div className="task">

          <div className="schedule-icon">
            <StretchHorizontal size={20} />
          </div>

          <button
            onClick={() =>
              setMobility(Math.max(0, mobility - 5))
            }
          >
            -
          </button>

          <strong>{mobility} min</strong>

          <button
            onClick={() =>
              setMobility(Math.min(mobilityGoal, mobility + 5))
            }
          >
            +
          </button>

        </div>

      </div>



      <div className="card">

        <h2>Mobility Library</h2>

        {[
          ["Morning Reset", "5 min"],
          ["Desk Break", "3 min"],
          ["Hip Opener", "8 min"],
          ["Full Body Recovery", "15 min"],
          ["Bedtime Stretch", "10 min"],
        ].map(([title, time]) => (

          <div className="task" key={title}>

            <div className="schedule-icon">
              <StretchHorizontal size={20}/>
            </div>

            <div>
              <strong>{title}</strong>
              <small>{time}</small>
            </div>

            <Play size={18}/>

          </div>

        ))}

      </div>

    </div>
  );
}
