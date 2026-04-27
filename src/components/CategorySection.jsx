import ItemCard from "./ItemCard";

function CategorySection({ title, items }) {
  return (
    <div style={{ marginBottom: "50px" }}>
      {/* Category Title */}
      <h2 style={{ marginBottom: "20px" }}>{title}</h2>

      {/* Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 240px))",
          gap: "20px",
          justifyContent: "center", // ⭐ centers items when less
        }}
      >
        {items.map((item) => (
          <ItemCard key={item.itemname} item={item} />
        ))}
      </div>
    </div>
  );
}

export default CategorySection;