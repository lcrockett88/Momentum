import useLocalStorage from "./useLocalStorage";
import { routines, DayMode } from "../data/routines";
import { TimelineItem } from "../types";

function useTimeline() {
  const [mode, setMode] = useLocalStorage<DayMode>(
    "momentum-day-mode",
    "Workday"
  );

  const [items, setItems] = useLocalStorage<TimelineItem[]>(
    `momentum-timeline-${mode}`,
    routines[mode]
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


  function moveItem(
    id: string,
    direction: "up" | "down"
  ) {
    const index = items.findIndex(
      (item) => item.id === id
    );

    if (index === -1) return;

    const newItems = [...items];

    const newIndex =
      direction === "up"
        ? index - 1
        : index + 1;

    if (
      newIndex < 0 ||
      newIndex >= items.length
    ) {
      return;
    }

    [
      newItems[index],
      newItems[newIndex],
    ] = [
      newItems[newIndex],
      newItems[index],
    ];

    setItems(newItems);
  }


  function changeMode(newMode: DayMode) {
    setMode(newMode);
  }


  return {
    items,
    mode,
    setMode: changeMode,
    toggleComplete,
    addItem,
    addChildItem,
    updateItem,
    deleteItem,
    moveItem,
  };
}

export default useTimeline;
