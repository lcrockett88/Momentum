import { useState } from "react";
import { TimelineItem } from "../types";
import useTimeline from "../hooks/useTimeline";
import FoodPicker from "./FoodPicker";
import MovementPicker from "./MovementPicker";
import EditItemModal from "./EditItemModal";
import ItemMenu from "./ItemMenu";

function TimelineCard({
  item,
  toggleComplete,
  updateItem,
  deleteItem,
  moveItem,
}: {
  item: TimelineItem;
  toggleComplete: (id: string) => void;
  updateItem: (item: TimelineItem) => void;
  deleteItem: (id: string) => void;
  moveItem: (
    id: string,
    direction: "up" | "down"
  ) => void;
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
          onClick={() =>
            toggleComplete(item.id)
          }
          aria-label="Complete item"
        >
          {item.completed ? "✓" : ""}
        </button>


        <div className="timeline-content">

          <div className="timeline-header">

            <div>
              <h3>{item.title}</h3>

              {item.time && (
                <p>{item.time}</p>
              )}
            </div>


            <ItemMenu
              onEdit={() =>
                setEditing(true)
              }
              onDelete={() =>
                deleteItem(item.id)
              }
              onMoveUp={() =>
                moveItem(item.id, "up")
              }
              onMoveDown={() =>
                moveItem(item.id, "down")
              }
            />

          </div>


          {item.duration && (
            <span className="duration">
              {item.duration} min
            </span>
          )}


          {item.details && (
            <p className="details">
              {item.details}
            </p>
          )}


          {item.category !== "Personal" && (
            <span className="category">
              {item.category}
            </span>
          )}


          {item.category === "Food" && (
            <>
              <button
                className="action-button"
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
                className="action-button"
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
                deleteItem={deleteItem}
                moveItem={moveItem}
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
    deleteItem,
    moveItem,
  } = useTimeline();

  return (
    <div className="timeline">
      {items.map((item) => (
        <TimelineCard
          key={item.id}
          item={item}
          toggleComplete={toggleComplete}
          updateItem={updateItem}
          deleteItem={deleteItem}
          moveItem={moveItem}
        />
      ))}
    </div>
  );
}

export default Timeline;
