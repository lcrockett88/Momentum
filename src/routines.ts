export type RoutineItem = {
  id: number;
  title: string;
  time: string;
  category: string;
  fixed: boolean;
  enabled: boolean;
};

export type Routine = {
  name: string;
  items: RoutineItem[];
};

export const defaultWorkday: Routine = {
  name: "Workday",
  items: [
    {
      id: 1,
      title: "Wake Up",
      time: "6:00 AM",
      category: "Morning",
      fixed: true,
      enabled: true,
    },
    {
      id: 2,
      title: "Mobility",
      time: "6:05 AM",
      category: "Move",
      fixed: false,
      enabled: true,
    },
    {
      id: 3,
      title: "Walking Pad",
      time: "6:15 AM",
      category: "Move",
      fixed: false,
      enabled: true,
    },
    {
      id: 4,
      title: "Coffee + Collagen",
      time: "7:05 AM",
      category: "Nutrition",
      fixed: false,
      enabled: true,
    },
    {
      id: 5,
      title: "Breakfast",
      time: "7:20 AM",
      category: "Nutrition",
      fixed: false,
      enabled: true,
    },
    {
      id: 6,
      title: "Start Work",
      time: "8:00 AM",
      category: "Work",
      fixed: true,
      enabled: true,
    },
    {
      id: 7,
      title: "Dinner",
      time: "5:00 PM",
      category: "Nutrition",
      fixed: true,
      enabled: true,
    },
    {
      id: 8,
      title: "Wind Down",
      time: "9:00 PM",
      category: "Health",
      fixed: false,
      enabled: true,
    },
    {
      id: 9,
      title: "Bedtime",
      time: "10:00 PM",
      category: "Health",
      fixed: true,
      enabled: true,
    },
  ],
};

export const defaultWeekend: Routine = {
  name: "Weekend",
  items: [
    {
      id: 1,
      title: "Wake Up",
      time: "7:00 AM",
      category: "Morning",
      fixed: false,
      enabled: true,
    },
    {
      id: 2,
      title: "Mobility",
      time: "7:15 AM",
      category: "Move",
      fixed: false,
      enabled: true,
    },
    {
      id: 3,
      title: "Walking Pad",
      time: "7:30 AM",
      category: "Move",
      fixed: false,
      enabled: true,
    },
    {
      id: 4,
      title: "Dinner",
      time: "5:00 PM",
      category: "Nutrition",
      fixed: true,
      enabled: true,
    },
    {
      id: 5,
      title: "Wind Down",
      time: "9:00 PM",
      category: "Health",
      fixed: false,
      enabled: true,
    },
    {
      id: 6,
      title: "Bedtime",
      time: "10:00 PM",
      category: "Health",
      fixed: true,
      enabled: true,
    },
  ],
};

export const defaultVacation: Routine = {
  name: "Vacation",
  items: [
    {
      id: 1,
      title: "Morning Routine",
      time: "Flexible",
      category: "Morning",
      fixed: false,
      enabled: true,
    },
    {
      id: 2,
      title: "Movement",
      time: "Flexible",
      category: "Move",
      fixed: false,
      enabled: true,
    },
    {
      id: 3,
      title: "Dinner",
      time: "Flexible",
      category: "Nutrition",
      fixed: false,
      enabled: true,
    },
    {
      id: 4,
      title: "Wind Down",
      time: "Flexible",
      category: "Health",
      fixed: false,
      enabled: true,
    },
  ],
};
