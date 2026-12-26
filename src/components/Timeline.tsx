import { useState } from "react";
import { TimelineItem } from "../types";
import useTimeline from "../hooks/useTimeline";
import FoodPicker from "./FoodPicker";
import MovementPicker from "./MovementPicker";
import EditItemModal from "./EditItemModal";

function TimelineCard({
  item,
  toggleComplete,
  updateItem,
}: {
  item: TimelineItem;
  toggleComplete: (id: string) => void;
  updateItem: (item: TimelineItem) => void;
}) {
  const [showFood, setShowFood] = useState(false);
  const [showMovement, setShowMovement] = useState(false);
  const [editing, setEditing] = useState(false);

  return (
    <div
      className={`timeline-item ${
        item.completed ? "completed" : ""
      }`}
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

          {item.time && (
            <p>{item.time}</p>
          )}

          {item.duration && (
            <p>{item.duration} min</p>
          )}

          <small>
            {item.category}
          </small>

          <button
            onClick={() => setEditing(true)}
          >
            Edit
          </button>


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


      {item.children &&
        item.children.length > 0 && (
          <div className="children">
            {item.children.map((child) => (
              <TimelineCard
                key={child.id}
                item={child}
                toggleComplete={toggleComplete}
                updateItem={updateItem}
              />
            ))}
          </div>
        )}


      {editing && (
        <EditItemModal
          item={item}
          onClose={() =>
            setEditing(false)
          }
          onSave={(updatedItem) => {
            updateItem(updatedItem);
            setEditing(false);
          }}
        />
      )}

    </div>
  );
}


function Timeline() {
  const {
    items,
    toggleComplete,
    updateItem,
  } = useTimeline();


  return (
    <div className="timeline">

      {items.map((item) => (
        <TimelineCard
          key={item.id}
          item={item}
          toggleComplete={toggleComplete}
          updateItem={updateItem}
        />
      ))}

    </div>
  );
}


export default Timeline;
