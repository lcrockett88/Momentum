import { Dumbbell, Play, StretchHorizontal, Footprints } from "lucide-react";
import "./styles.css";

export default function Move() {
  const mobility = [
    {
      title: "Morning Reset",
      time: "5 min",
      description: "Wake up your body and loosen up",
    },
    {
      title: "Desk Break",
      time: "3 min",
      description: "Neck, shoulders, and posture reset",
    },
    {
      title: "Hip Opener",
      time: "8 min",
      description: "Mobility for hips and lower body",
    },
    {
      title: "Full Body Recovery",
      time: "15 min",
      description: "Relax and restore",
    },
    {
      title: "Bedtime Stretch",
      time: "10 min",
      description: "Wind down before sleep",
    },
  ];

  return (
    <div className="app">

      <div className="header">
        <h1>Move</h1>
        <p>Movement that supports your day</p>
      </div>


      <div className="card">
        <h2>Today's Movement</h2>

        <div className="task">
          <div className="schedule-icon">
            <Footprints size={20} />
          </div>

          <div>
            <strong>Walking Pad</strong>
            <small>30 minutes</small>
          </div>
        </div>


        <div className="task">
          <div className="schedule-icon">
            <Dumbbell size={20} />
          </div>

          <div>
            <strong>Strength</strong>
            <small>Optional</small>
          </div>
        </div>

      </div>


      <div className="card">

        <h2>Mobility Library</h2>

        {mobility.map((item) => (
          <div className="task" key={item.title}>

            <div className="schedule-icon">
              <StretchHorizontal size={20} />
            </div>

            <div>
              <strong>{item.title}</strong>
              <small>{item.time}</small>
              <p>{item.description}</p>
            </div>

            <Play size={18} />

          </div>
        ))}

      </div>

    </div>
  );
}
