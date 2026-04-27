import styles from "./FilterBar.module.css";

function FilterBar({ search, setSearch }) {
  return (
    <input
      className={styles.input}
      placeholder="Search..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default FilterBar;