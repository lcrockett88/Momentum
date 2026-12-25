export type ScheduleItem = {
  id: number;
  time: string;
  title: string;
  category: string;
  fixed: boolean;
};

export const workdaySchedule: ScheduleItem[] = [
  {
    id: 1,
    time: "6:00 AM",
    title: "Wake Up",
    category: "Morning",
    fixed: true,
  },
  {
    id: 2,
    time: "6:05 AM",
    title: "Mobility",
    category: "Move",
    fixed: false,
  },
  {
    id: 3,
    time: "6:15 AM",
    title: "Walking Pad",
    category: "Move",
    fixed: false,
  },
  {
    id: 4,
    time: "7:05 AM",
    title: "Coffee + Collagen",
    category: "Nutrition",
    fixed: false,
  },
  {
    id: 5,
    time: "7:20 AM",
    title: "Breakfast",
    category: "Nutrition",
    fixed: false,
  },
  {
    id: 6,
    time: "8:00 AM",
    title: "Start Work",
    category: "Work",
    fixed: true,
  },
  {
    id: 7,
    time: "5:00 PM",
    title: "Dinner",
    category: "Nutrition",
    fixed: true,
  },
  {
    id: 8,
    time: "9:00 PM",
    title: "Wind Down",
    category: "Health",
    fixed: false,
  },
  {
    id: 9,
    time: "10:00 PM",
    title: "Bedtime",
    category: "Health",
    fixed: true,
  },
];

export const weekendSchedule: ScheduleItem[] = [
  {
    id: 1,
    time: "7:00 AM",
    title: "Wake Up",
    category: "Morning",
    fixed: false,
  },
  {
    id: 2,
    time: "7:15 AM",
    title: "Mobility",
    category: "Move",
    fixed: false,
  },
  {
    id: 3,
    time: "7:30 AM",
    title: "Walking Pad",
    category: "Move",
    fixed: false,
  },
  {
    id: 4,
    time: "5:00 PM",
    title: "Dinner",
    category: "Nutrition",
    fixed: true,
  },
  {
    id: 5,
    time: "9:00 PM",
    title: "Wind Down",
    category: "Health",
    fixed: false,
  },
  {
    id: 6,
    time: "10:00 PM",
    title: "Bedtime",
    category: "Health",
    fixed: true,
  },
];

export const vacationSchedule: ScheduleItem[] = [
  {
    id: 1,
    time: "Flexible",
    title: "Morning Routine",
    category: "Morning",
    fixed: false,
  },
  {
    id: 2,
    time: "Flexible",
    title: "Movement",
    category: "Move",
    fixed: false,
  },
  {
    id: 3,
    time: "5:00 PM",
    title: "Dinner",
    category: "Nutrition",
    fixed: false,
  },
  {
    id: 4,
    time: "9:00 PM",
    title: "Wind Down",
    category: "Health",
    fixed: false,
  },
];
