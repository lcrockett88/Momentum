import { useTimeline } from "../hooks/useTimeline";
import { TimelineItem } from "../types";

function TimelineCard({
  item,
  toggleComplete,
  nested = false,
}: {
  item: TimelineItem;
  toggleComplete: (id: string) => void;
  nested?: boolean;
}) {
  return (
    <div
      className={`timeline-item ${
        item.completed ? "completed" : ""
      } ${nested ? "nested" : ""}`}
    >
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

      {item.children && item.children.length > 0 && (
        <div className="children">
          {item.children.map((child) => (
            <TimelineCard
              key={child.id}
              item={child}
              toggleComplete={toggleComplete}
              nested
            />
          ))}
        </div>
      )}
    </div>
  );
}

function Timeline() {
  const { items, toggleComplete } = useTimeline();

  return (
    <div className="timeline">
      {items.map((item) => (
        <TimelineCard
          key={item.id}
          item={item}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default Timeline;
