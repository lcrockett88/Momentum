import { foodLibrary } from "../data/foodLibrary";
import { TimelineItem } from "../types";
import { useTimeline } from "../hooks/useTimeline";

function FoodPicker({
  parentId,
}: {
  parentId: string;
}) {
  const { addChildItem } = useTimeline();

  function addFood(food: typeof foodLibrary[number]) {
    const item: TimelineItem = {
      id: Date.now().toString(),
      title: food.name,
      time: "",
      category: "Food",
      completed: false,
      details: `${food.calories} cal • ${food.protein}g protein`,
    };

    addChildItem(parentId, item);
  }

  return (
    <div className="food-picker">
      <h3>Add Food</h3>

      {foodLibrary.map((food) => (
        <button
          key={food.id}
          className="picker-item"
          onClick={() => addFood(food)}
        >
          <strong>{food.name}</strong>

          <span>
            {food.calories} cal • {food.protein}g protein
          </span>
        </button>
      ))}
    </div>
  );
}

export default FoodPicker;
