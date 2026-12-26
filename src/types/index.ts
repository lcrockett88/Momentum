export type ItemCategory =
  | "Movement"
  | "Food"
  | "Work"
  | "Health"
  | "Errand"
  | "Personal";

export type TimelineItem = {
  id: string;
  title: string;
  time: string;
  duration?: number;
  category: ItemCategory;
  completed: boolean;
  recurring?: boolean;
  details?: string;
  children?: TimelineItem[];
};
