import { useState } from "react";
import { Link } from "react-router-dom";

function CategoryPage() {
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    const res = await fetch(
      "https://www.themealdb.com/api/json/v1/1/categories.php"
    );
    const data = await res.json();
    setCategories(data.categories);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Meal Categories</h1>

      <button onClick={fetchCategories}>
        View Meal Categories
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "20px", marginTop: "20px" }}>
        {categories.map((cat) => (
          <div key={cat.idCategory} style={{ border: "1px solid gray", padding: "10px", borderRadius: "10px" }}>
            <img
              src={cat.strCategoryThumb}
              alt={cat.strCategory}
              width="100%"
            />
            <h3>{cat.strCategory}</h3>
            <p>{cat.strCategoryDescription.slice(0, 100)}...</p>

            <Link to={`/meals/${cat.strCategory}`}>
              View Food
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;
