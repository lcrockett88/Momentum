import { foodLibrary } from "../data/foodLibrary";

function FoodPicker() {
  return (
    <div className="food-picker">
      <h3>Add Food</h3>

      {foodLibrary.map((food) => (
        <button
          key={food.id}
          className="picker-item"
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
