import { CalendarDays, HeartPulse, Dumbbell, Utensils, ChartNoAxesCombined } from "lucide-react";

type BottomNavProps = {
  current: string;
  onChange: (page: string) => void;
};

export default function BottomNav({
  current,
  onChange,
}: BottomNavProps) {

  const items = [
    {
      name: "Plan",
      icon: <CalendarDays size={20} />,
    },
    {
      name: "Food",
      icon: <Utensils size={20} />,
    },
    {
      name: "Move",
      icon: <Dumbbell size={20} />,
    },
    {
      name: "Health",
      icon: <HeartPulse size={20} />,
    },
    {
      name: "Progress",
      icon: <ChartNoAxesCombined size={20} />,
    },
  ];

  return (
    <div className="nav">
      {items.map((item) => (
        <span
          key={item.name}
          className={current === item.name ? "active" : ""}
          onClick={() => onChange(item.name)}
        >
          {item.icon}
          <div>{item.name}</div>
        </span>
      ))}
    </div>
  );
}
