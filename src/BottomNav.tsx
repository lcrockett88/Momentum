import {
  CalendarDays,
  HeartPulse,
  Dumbbell,
  Utensils,
  ChartNoAxesCombined,
} from "lucide-react";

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
      icon: <CalendarDays size={22} />,
    },
    {
      name: "Food",
      icon: <Utensils size={22} />,
    },
    {
      name: "Move",
      icon: <Dumbbell size={22} />,
    },
    {
      name: "Health",
      icon: <HeartPulse size={22} />,
    },
    {
      name: "Progress",
      icon: <ChartNoAxesCombined size={22} />,
    },
  ];

  return (
    <nav className="nav">
      {items.map((item) => (
        <button
          key={item.name}
          className={`nav-item ${
            current === item.name ? "active" : ""
          }`}
          onClick={() => onChange(item.name)}
        >
          <span className="nav-icon">
            {item.icon}
          </span>

          <span className="nav-label">
            {item.name}
          </span>
        </button>
      ))}
    </nav>
  );
}