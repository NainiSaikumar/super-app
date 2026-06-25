import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useStore from "../store/useStore";
import CategoryCard from "../components/CategoryCard";

const categories = [
  "Action",
  "Comedy",
  "Drama",
  "Music",
  "Sports",
  "Thriller",
  "Fantasy",
  "Romance",
];

function Categories() {
  const navigate = useNavigate();

  const { setCategories } = useStore();

  const [selected, setSelected] = useState([]);

  const toggleCategory = (category) => {
    if (selected.includes(category)) {
      setSelected(selected.filter((item) => item !== category));
    } else {
      setSelected([...selected, category]);
    }
  };

  const handleNext = () => {
    if (selected.length < 3) {
      alert("Please select at least 3 categories");
      return;
    }

    setCategories(selected);

    localStorage.setItem("categories", JSON.stringify(selected));

    navigate("/dashboard");
  };

  return (
    <div
      style={{
        padding: "40px",
      }}
    >
      <h1>Select Your Categories</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "40px",
        }}
      >
        {categories.map((item) => (
          <CategoryCard
            key={item}
            title={item}
            selected={selected.includes(item)}
            onClick={() => toggleCategory(item)}
          />
        ))}
      </div>

      <button
        onClick={handleNext}
        style={{
          marginTop: "40px",
          padding: "15px 40px",
          background: "green",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Continue
      </button>
    </div>
  );
}

export default Categories;