import { useState } from "react";

function AddItemButton() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="add-button"
      >
        + Add
      </button>

      {open && (
        <div className="add-menu">
          <button>
            🍽 Food
          </button>

          <button>
            💪 Workout
          </button>

          <button>
            ✓ Task
          </button>

          <button>
            📅 Appointment
          </button>
        </div>
      )}
    </div>
  );
}

export default AddItemButton;
