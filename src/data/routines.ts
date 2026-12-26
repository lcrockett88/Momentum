import { TimelineItem } from "../types";
import { scheduleTemplate } from "./scheduleTemplate";

export type DayMode =
  | "Workday"
  | "Weekend"
  | "Vacation";


function cloneSchedule(items: TimelineItem[]) {
  return items.map((item) => ({
    ...item,
    completed: false,
    children: item.children
      ? [...item.children]
      : undefined,
  }));
}


export const routines: Record<
  DayMode,
  TimelineItem[]
> = {
  Workday: cloneSchedule(scheduleTemplate),

  Weekend: [
    {
      id: "weekend-morning",
      title: "Morning Routine",
      time: "8:00 AM",
      duration: 30,
      category: "Health",
      completed: false,
      recurring: true,
      details: "Slow morning start",
    },
    {
      id: "weekend-movement",
      title: "Movement",
      time: "9:00 AM",
      duration: 30,
      category: "Movement",
      completed: false,
      recurring: true,
      details: "Walking pad, workout, or mobility",
    },
    {
      id: "weekend-food",
      title: "Breakfast",
      time: "10:00 AM",
      duration: 30,
      category: "Food",
      completed: false,
      recurring: true,
      details: "Flexible weekend meal",
    },
    {
      id: "weekend-personal",
      title: "Personal Time",
      time: "",
      category: "Personal",
      completed: false,
      recurring: true,
      details: "Errands, hobbies, relaxing",
    },
  ],

  Vacation: [
    {
      id: "vacation-morning",
      title: "Morning Routine",
      time: "8:00 AM",
      duration: 30,
      category: "Health",
      completed: false,
      recurring: true,
      details: "Flexible vacation start",
    },
    {
      id: "vacation-movement",
      title: "Move Your Body",
      time: "",
      duration: 30,
      category: "Movement",
      completed: false,
      recurring: true,
      details: "Walk, explore, or stretch",
    },
    {
      id: "vacation-personal",
      title: "Enjoy The Day",
      time: "",
      category: "Personal",
      completed: false,
      recurring: true,
      details: "No strict schedule",
    },
  ],
};
