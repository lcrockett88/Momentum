import { useState } from "react";

function ItemMenu({
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
}: {
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="item-menu">
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
      >
        ⋯
      </button>

      {open && (
        <div className="menu-options">
          <button onClick={onEdit}>
            Edit
          </button>

          <button onClick={onMoveUp}>
            Move Up
          </button>

          <button onClick={onMoveDown}>
            Move Down
          </button>

          <button onClick={onDelete}>
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default ItemMenu;
