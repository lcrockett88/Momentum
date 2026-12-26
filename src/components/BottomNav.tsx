import {
  Home,
  Utensils,
  Dumbbell,
  BarChart3,
} from "lucide-react";

function BottomNav() {
  return (
    <nav className="bottom-nav">

      <button className="nav-item active">
        <Home />
        <span>Home</span>
      </button>

      <button className="nav-item">
        <Utensils />
        <span>Food</span>
      </button>

      <button className="nav-item">
        <Dumbbell />
        <span>Move</span>
      </button>

      <button className="nav-item">
        <BarChart3 />
        <span>Progress</span>
      </button>

    </nav>
  );
}

export default BottomNav;
