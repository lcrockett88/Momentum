import { TimelineItem } from "../types";

function EditItemModal({
  item,
  onClose,
  onSave,
}: {
  item: TimelineItem;
  onClose: () => void;
  onSave: (item: TimelineItem) => void;
}) {
  return (
    <div className="modal">
      <div className="modal-card">
        <h3>Edit Item</h3>

        <input
          value={item.title}
          onChange={(e) =>
            onSave({
              ...item,
              title: e.target.value,
            })
          }
        />

        <input
          value={item.time}
          onChange={(e) =>
            onSave({
              ...item,
              time: e.target.value,
            })
          }
        />

        <button onClick={onClose}>
          Done
        </button>
      </div>
    </div>
  );
}

export default EditItemModal;
