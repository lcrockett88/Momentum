import { useMemo, useState } from "react";
import { foods } from "../data/foods";

interface Props {
  onSelect?: (id: string) => void;
}

export default function FoodLibrary({
  onSelect,
}: Props) {
  const [search, setSearch] = useState("");

  const filteredFoods = useMemo(() => {
    return foods.filter((food) =>
      food.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="card">

      <h2>Food Library</h2>

      <input
        placeholder="Search foods..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <h3>Favorites</h3>

      {filteredFoods
        .filter((food) => food.favorite)
        .map((food) => (
          <button
            key={food.id}
            className="picker-item"
            onClick={() =>
              onSelect?.(food.id)
            }
          >
            <strong>{food.name}</strong>

            <span>
              {food.calories} cal •{" "}
{food.protein}g protein •{" "}
{food.fiber}g fiber
            </span>
          </button>
        ))}

      <h3>All Foods</h3>

      {filteredFoods.map((food) => (
        <button
          key={food.id}
          className="picker-item"
          onClick={() =>
            onSelect?.(food.id)
          }
        >
          <strong>{food.name}</strong>

          <span>
            {food.calories} cal •{" "}
{food.protein}g protein •{" "}
{food.fiber}g fiber
          </span>
        </button>
      ))}

    </div>
  );
}
