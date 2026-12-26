import { useState } from "react";
import { Pencil } from "lucide-react";
import { TimelineItem } from "../types";
import useTimeline from "../hooks/useTimeline";
import FoodPicker from "./FoodPicker";
import MovementPicker from "./MovementPicker";
import EditItemModal from "./EditItemModal";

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

      <div className="timeline-row">

        <button
          className="small-check"
          onClick={() =>
            toggleComplete(item.id)
          }
          aria-label="Complete item"
        >
          {item.completed ? "✓" : ""}
        </button>


        <div className="timeline-info">

          <div className="timeline-title-row">

            <div>
              <h3>{item.title}</h3>

              {item.time && (
                <p>{item.time}</p>
              )}
            </div>


            <button
              className="edit-button"
              onClick={() =>
                setEditing(true)
              }
              aria-label="Edit item"
            >
              <Pencil size={17} />
            </button>

          </div>


          {item.duration && (
            <span className="timeline-meta">
              {item.duration} min
            </span>
          )}


          {item.category !== "Personal" && (
            <span className="timeline-category">
              {item.category}
            </span>
          )}


          {item.details && (
            <p className="timeline-details">
              {item.details}
            </p>
          )}


          {item.category === "Food" && (
            <>
              <button
                className="timeline-action"
                onClick={() =>
                  setShowFood(!showFood)
                }
              >
                {showFood
                  ? "Hide meals"
                  : "Add meal →"}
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
                className="timeline-action"
                onClick={() =>
                  setShowMovement(!showMovement)
                }
              >
                {showMovement
                  ? "Hide options"
                  : "Choose movement →"}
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


export default function Timeline() {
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
