import { scheduleTemplate } from "../data/scheduleTemplate";

function Timeline() {
  return (
    <div className="timeline">
      {scheduleTemplate.map((item) => (
        <div
          key={item.id}
          className="timeline-item"
        >
          <div className="timeline-time">
            {item.time}
          </div>

          <div className="timeline-card">
            <h3>{item.title}</h3>

            {item.duration && (
              <p>{item.duration} min</p>
            )}

            <small>{item.category}</small>

            {item.category === "Food" && (
              <button>
                + Add Food
              </button>
            )}

            {item.category === "Movement" && (
              <button>
                + Choose Workout
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Timeline;
