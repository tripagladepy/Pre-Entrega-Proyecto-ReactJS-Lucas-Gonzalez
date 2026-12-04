
import Item from "./Item";
import styles from "./ItemList.module.css";

const ItemList = ({ productos }) => {
  if (!productos || productos.length === 0) {
    return (
      <div className={styles.empty}>
        <span>🍃</span>
        <h2>Todavía no hay productos</h2>
        <p>Pronto vas a encontrar novedades en nuestra selección.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {productos.map((producto) => (
        <Item key={producto.id} {...producto} />
      ))}
    </div>
  );
};

export default ItemList;
