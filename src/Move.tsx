import { Play, StretchHorizontal, Footprints } from "lucide-react";
import ProgressBar from "./ProgressBar";
import useLocalStorage from "./useLocalStorage";
import "./styles.css";

export default function Move() {

  const [walking, setWalking] =
    useLocalStorage("walking", 0);

  const [mobility, setMobility] =
    useLocalStorage("mobility", 0);


  const walkingGoal = 30;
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


          <strong>
            {walking} min
          </strong>


          <button
            onClick={() =>
              setWalking(
                Math.min(walkingGoal, walking + 5)
              )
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


          <strong>
            {mobility} min
          </strong>


          <button
            onClick={() =>
              setMobility(
                Math.min(mobilityGoal, mobility + 5)
              )
            }
          >
            +
          </button>

        </div>


      </div>



      <div className="card">

        <h2>Mobility Library</h2>


        <div className="task">
          <div className="schedule-icon">
            <StretchHorizontal size={20}/>
          </div>

          <div>
            <strong>Morning Reset</strong>
            <small>5 min</small>
          </div>

          <Play size={18}/>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <StretchHorizontal size={20}/>
          </div>

          <div>
            <strong>Desk Break</strong>
            <small>3 min</small>
          </div>

          <Play size={18}/>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <StretchHorizontal size={20}/>
          </div>

          <div>
            <strong>Hip Opener</strong>
            <small>8 min</small>
          </div>

          <Play size={18}/>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <StretchHorizontal size={20}/>
          </div>

          <div>
            <strong>Full Body Recovery</strong>
            <small>15 min</small>
          </div>

          <Play size={18}/>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <StretchHorizontal size={20}/>
          </div>

          <div>
            <strong>Bedtime Stretch</strong>
            <small>10 min</small>
          </div>

          <Play size={18}/>
        </div>


      </div>


    </div>
  );
}
