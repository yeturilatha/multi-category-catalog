import { useState } from "react";
import Navbar from "../components/Navbar";
import FilterBar from "../components/FilterBar";
import CategorySection from "../components/CategorySection";
import items from "../data/items";
import categories from "../data/categories";

function HomePage() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />
      <div className="container">
        <FilterBar search={search} setSearch={setSearch} />

        {categories.map((cat) => {
          const catItems = items.filter(
            (item) =>
              item.category.toLowerCase() === cat.id.toLowerCase() &&
              item.itemname.toLowerCase().includes(search.toLowerCase())
          );

          if (!catItems.length) return null;

          return (
            <CategorySection
              key={cat.id}
              title={cat.label}
              items={catItems}
            />
          );
        })}
      </div>
    </>
  );
}

export default HomePage;