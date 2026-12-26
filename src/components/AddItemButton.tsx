import { useTimeline } from "../hooks/useTimeline";

function AddItemButton() {
  const { addItem } = useTimeline();

  function addFood() {
    addItem({
      id: Date.now().toString(),
      title: "New Meal",
      time: "12:00 PM",
      category: "Food",
      completed: false,
      details: "Add food details",
    });
  }

  function addWorkout() {
    addItem({
      id: Date.now().toString(),
      title: "New Workout",
      time: "4:00 PM",
      category: "Movement",
      completed: false,
      details: "Choose workout",
    });
  }

  function addTask() {
    addItem({
      id: Date.now().toString(),
      title: "New Task",
      time: "3:00 PM",
      category: "Personal",
      completed: false,
    });
  }

  return (
    <div>
      <button className="add-button">
        + Add
      </button>

      <div className="add-menu">
        <button onClick={addFood}>
          🍽 Food
        </button>

        <button onClick={addWorkout}>
          💪 Workout
        </button>

        <button onClick={addTask}>
          ✓ Task
        </button>
      </div>
    </div>
  );
}

export default AddItemButton;
