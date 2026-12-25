import { Play, StretchHorizontal, Footprints, Plus } from "lucide-react";
import ProgressBar from "./ProgressBar";
import useLocalStorage from "./useLocalStorage";
import "./styles.css";

export default function Move() {
  const [walking, setWalking] =
    useLocalStorage("walking", 0);

  const [mobility, setMobility] =
    useLocalStorage("mobility", 0);

  const [outdoorWalk, setOutdoorWalk] =
    useLocalStorage("outdoorWalk", 0);

  const [otherExercise, setOtherExercise] =
    useLocalStorage("otherExercise", 0);


  const totalMovement =
    walking +
    mobility +
    outdoorWalk +
    otherExercise;


  return (
    <div className="app">

      <div className="header">
        <h1>Move</h1>
        <p>Movement that supports your day</p>
      </div>


      <div className="card">

        <h2>Today's Movement</h2>


        <ProgressBar
          label="Total Movement"
          current={totalMovement}
          goal={40}
          unit=" min"
        />


        <div className="task">

          <div className="schedule-icon">
            <Footprints size={20} />
          </div>

          <div>
            <strong>Walking Pad</strong>
            <small>{walking} min</small>
          </div>

          <button
            onClick={() =>
              setWalking(Math.max(0, walking - 5))
            }
          >
            -
          </button>

          <button
            onClick={() =>
              setWalking(walking + 5)
            }
          >
            +
          </button>

        </div>


        <div className="task">

          <div className="schedule-icon">
            <Footprints size={20} />
          </div>

          <div>
            <strong>Outdoor Walk</strong>
            <small>{outdoorWalk} min</small>
          </div>

          <button
            onClick={() =>
              setOutdoorWalk(
                Math.max(0, outdoorWalk - 5)
              )
            }
          >
            -
          </button>

          <button
            onClick={() =>
              setOutdoorWalk(
                outdoorWalk + 5
              )
            }
          >
            +
          </button>

        </div>


        <div className="task">

          <div className="schedule-icon">
            <StretchHorizontal size={20} />
          </div>

          <div>
            <strong>Mobility</strong>
            <small>{mobility} min</small>
          </div>

          <button
            onClick={() =>
              setMobility(Math.max(0, mobility - 5))
            }
          >
            -
          </button>

          <button
            onClick={() =>
              setMobility(mobility + 5)
            }
          >
            +
          </button>

        </div>


        <div className="task">

          <div className="schedule-icon">
            <Plus size={20} />
          </div>

          <div>
            <strong>Other Exercise</strong>
            <small>{otherExercise} min</small>
          </div>

          <button
            onClick={() =>
              setOtherExercise(
                Math.max(0, otherExercise - 5)
              )
            }
          >
            -
          </button>

          <button
            onClick={() =>
              setOtherExercise(
                otherExercise + 5
              )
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