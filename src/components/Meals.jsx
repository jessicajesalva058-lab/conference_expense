import { useDispatch, useSelector } from "react-redux";
import { meals } from "../data/products";
import { setMealQuantity } from "../features/conference/conferenceSlice";

function Meals() {
  const dispatch = useDispatch();
  const selectedMeals = useSelector((state) => state.conference.meals);

  return (
    <section id="meals">
      <h2>Meals</h2>

      <div className="card-container">
        {meals.map((meal) => (
          <div key={meal.id} className="card">
            <h3>{meal.name}</h3>

            <p>🍽 ${meal.price} per person</p>

            <input
              type="number"
              min="0"
              placeholder="Number of people"
              value={selectedMeals[meal.name] || ""}
              onChange={(e) =>
                dispatch(
                  setMealQuantity({
                    meal: meal.name,
                    quantity: Number(e.target.value),
                  }),
                )
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}

export default Meals;
