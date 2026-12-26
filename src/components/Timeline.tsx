import { useTimeline } from "../hooks/useTimeline";

function Timeline() {
  const { items, toggleComplete } = useTimeline();

  return (
    <div className="timeline">
      {items.map((item) => (
        <div
          key={item.id}
          className={`timeline-item ${
            item.completed ? "completed" : ""
          }`}
        >
          <div className="timeline-time">
            {item.time}
          </div>

          <div className="timeline-card">
            <button
              className="complete-button"
              onClick={() => toggleComplete(item.id)}
            >
              {item.completed ? "✓" : "○"}
            </button>

            <div className="timeline-content">
              <h3>{item.title}</h3>

              {item.duration && (
                <p>{item.duration} min</p>
              )}

              <small>{item.category}</small>

              {item.category === "Food" && (
                <button className="action-button">
                  + Add Food
                </button>
              )}

              {item.category === "Movement" && (
                <button className="action-button">
                  + Choose Workout
                </button>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Timeline;
