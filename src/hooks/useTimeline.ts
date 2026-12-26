import useLocalStorage from "./useLocalStorage";
import { scheduleTemplate } from "../data/scheduleTemplate";
import { TimelineItem } from "../types";

function useTimeline() {
  const [items, setItems] = useLocalStorage<TimelineItem[]>(
    "momentum-timeline",
    scheduleTemplate
  );

  function toggleComplete(id: string) {
    setItems(
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item
      )
    );
  }

  function addItem(item: TimelineItem) {
    setItems([
      ...items,
      item,
    ]);
  }

  function addChildItem(
    parentId: string,
    child: TimelineItem
  ) {
    setItems(
      items.map((item) =>
        item.id === parentId
          ? {
              ...item,
              children: [
                ...(item.children || []),
                child,
              ],
            }
          : item
      )
    );
  }

  function updateItem(updatedItem: TimelineItem) {
    setItems(
      items.map((item) =>
        item.id === updatedItem.id
          ? updatedItem
          : item
      )
    );
  }

  function deleteItem(id: string) {
    setItems(
      items.filter(
        (item) => item.id !== id
      )
    );
  }

  return {
    items,
    toggleComplete,
    addItem,
    addChildItem,
    updateItem,
    deleteItem,
  };
}

export default useTimeline;
