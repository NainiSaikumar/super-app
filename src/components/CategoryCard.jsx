function CategoryCard({ title, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: selected ? "#148A08" : "#333",
        color: "white",
        padding: "20px",
        borderRadius: "10px",
        cursor: "pointer",
        textAlign: "center",
        fontWeight: "bold",
        fontSize: "18px",
      }}
    >
      {title}
    </div>
  );
}

export default CategoryCard;