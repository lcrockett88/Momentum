import { scheduleTemplate } from "./data/scheduleTemplate";

function Plan() {
  return (
    <div className="page">
      <h2>Today</h2>

      <div className="timeline">
        {scheduleTemplate.map((item) => (
          <div
            key={item.id}
            className={`timeline-card ${
              item.completed ? "completed" : ""
            }`}
          >
            <div className="timeline-time">
              {item.time}
            </div>

            <div className="timeline-content">
              <h3>{item.title}</h3>

              {item.duration && (
                <p>{item.duration} min</p>
              )}

              <span>{item.category}</span>

              {item.category === "Food" && (
                <button>
                  + Add food
                </button>
              )}

              {item.category === "Movement" && (
                <button>
                  + Choose workout
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Plan;
