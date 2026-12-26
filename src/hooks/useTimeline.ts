import { useState } from "react";
import { scheduleTemplate } from "../data/scheduleTemplate";
import { TimelineItem } from "../types";

export function useTimeline() {
  const [items, setItems] = useState<TimelineItem[]>(
    scheduleTemplate
  );

  function toggleComplete(id: string) {
    setItems((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: !item.completed,
            }
          : item
      )
    );
  }

  return {
    items,
    toggleComplete,
  };
}
