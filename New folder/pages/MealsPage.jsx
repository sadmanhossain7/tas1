import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MealsPage() {
  const { category } = useParams();
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    )
      .then((res) => res.json())
      .then((data) => setMeals(data.meals));
  }, [category]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>{category} Meals</h1>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px" }}>
        {meals &&
          meals.map((meal) => (
            <div key={meal.idMeal} style={{ border: "1px solid gray", padding: "10px", borderRadius: "10px" }}>
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                width="100%"
              />
              <h4>{meal.strMeal}</h4>
            </div>
          ))}
      </div>
    </div>
  );
}

export default MealsPage;
