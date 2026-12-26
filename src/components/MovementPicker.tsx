import { movementLibrary } from "../data/movementLibrary";
import { TimelineItem } from "../types";
import useTimeline from "../hooks/useTimeline";

function MovementPicker({
  parentId,
}: {
  parentId: string;
}) {
  const { addChildItem } = useTimeline();

  function addMovement(
    movement: typeof movementLibrary[number]
  ) {
    const item: TimelineItem = {
      id: Date.now().toString(),
      title: movement.name,
      time: "",
      category: "Movement",
      completed: false,
      duration: movement.duration,
      details: movement.description,
    };

    addChildItem(parentId, item);
  }

  return (
    <div className="movement-picker">
      <h3>Choose Workout</h3>

      {movementLibrary.map((movement) => (
        <button
          key={movement.id}
          className="picker-item"
          onClick={() => addMovement(movement)}
        >
          <strong>{movement.name}</strong>

          <span>
            {movement.duration} min • {movement.category}
          </span>
        </button>
      ))}
    </div>
  );
}

export default MovementPicker;
