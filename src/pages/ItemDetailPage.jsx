import { useParams, useNavigate } from "react-router-dom";
import items from "../data/items";

function ItemDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const decodedName = decodeURIComponent(id);

  const item = items.find(
    (i) => i.itemname.trim() === decodedName.trim()
  );

  if (!item) return <h2>Item not found</h2>;

  return (
    <div className="container" style={{ maxWidth: "1000px", margin: "auto" }}>
      
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: "20px",
          padding: "8px 12px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      {/* Title */}
      <h1 style={{ marginBottom: "20px" }}>{item.itemname}</h1>

      {/* Layout */}
      <div
        style={{
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
          alignItems: "flex-start",
        }}
      >
        {/* Image */}
        <img
          src={item.image}
          alt={item.itemname}
          style={{
            width: "400px",
            borderRadius: "12px",
          }}
        />

        {/* Details */}
        <div>
          <h3 style={{ marginBottom: "10px" }}>
            Category: <span>{item.category}</span>
          </h3>

          <h3 style={{ marginTop: "20px" }}>Specifications:</h3>

          <ul style={{ marginTop: "10px", lineHeight: "1.8" }}>
            {item.itemprops.map((prop, index) => (
              <li key={index}>
                <strong>{prop.label}:</strong> {prop.value}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ItemDetailPage;