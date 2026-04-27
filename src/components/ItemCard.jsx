
import { useNavigate } from "react-router-dom";
import styles from "./ItemCard.module.css";

function ItemCard({ item }) {
  const navigate = useNavigate();

  return (
    <div
      className={styles.card}
      onClick={() =>
        navigate(`/item/${encodeURIComponent(item.itemname)}`)
      }
    >
      <img src={item.image} alt={item.itemname} />
      <h3>{item.itemname}</h3>
    </div>
  );
}

export default ItemCard;