import { useState } from "react";
import { useTimeline } from "../hooks/useTimeline";
import { TimelineItem } from "../types";
import FoodPicker from "./FoodPicker";
import MovementPicker from "./MovementPicker";

function TimelineCard({
  item,
  toggleComplete,
}: {
  item: TimelineItem;
  toggleComplete: (id: string) => void;
}) {
  const [showFood, setShowFood] = useState(false);
  const [showMovement, setShowMovement] = useState(false);

  return (
    <div
      className={`timeline-item ${
        item.completed ? "completed" : ""
      }`}
    >
      <div className="timeline-card">

        <button
          onClick={() => toggleComplete(item.id)}
          className="complete-button"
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
            <>
              <button
                onClick={() =>
                  setShowFood(!showFood)
                }
              >
                + Add Food
              </button>

              {showFood && (
                <FoodPicker
                  parentId={item.id}
                />
              )}
            </>
          )}

          {item.category === "Movement" && (
            <>
              <button
                onClick={() =>
                  setShowMovement(!showMovement)
                }
              >
                + Choose Workout
              </button>

              {showMovement && (
                <MovementPicker
                  parentId={item.id}
                />
              )}
            </>
          )}
        </div>
      </div>

      {item.children?.map((child) => (
        <TimelineCard
          key={child.id}
          item={child}
          toggleComplete={toggleComplete}
        />
      ))}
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
