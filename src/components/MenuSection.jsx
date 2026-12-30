import { useRef, useState } from "react";
import CategoryNavigation from "./CategoryNavigation.jsx";
import MenuGrid from "./MenuGrid.jsx";
import SearchBar from "./SearchBar.jsx";
import { categories } from "../data/menu.js";

export default function MenuSection({ query, onQueryChange, results, onOpenItem }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const contentRef = useRef(null);

  const selectCategory = (id) => {
    onQueryChange("");
    setActiveCategory(id);
    contentRef.current?.scrollIntoView();
  };

  const visible = activeCategory === "all" ? categories : categories.filter((category) => category.id === activeCategory);

  return (
    <section id="menu" className="menu">
      <div className="container menu-heading">
        <h2>Our Menu</h2>
        <SearchBar value={query} onChange={onQueryChange} />
      </div>
      <CategoryNavigation categories={categories} active={results ? null : activeCategory} onSelect={selectCategory} />
      <div className="container menu-content" ref={contentRef}>
        <p className="visually-hidden" role="status">
          {results ? `${results.length} ${results.length === 1 ? "dish" : "dishes"} found` : ""}
        </p>
        {!results && visible.map((category) => (
          <MenuGrid key={category.id} title={category.name} items={category.items} onOpenItem={onOpenItem} />
        ))}
        {results?.length > 0 && (
          <MenuGrid title={`Results for “${query.trim()}”`} items={results} onOpenItem={onOpenItem} />
        )}
        {results?.length === 0 && (
          <div className="no-results">
            <h3>We couldn’t find “{query.trim()}”</h3>
            <p>Try a shorter word, such as “chicken”, “soup” or “rice”.</p>
            <button type="button" className="button button-dark" onClick={() => onQueryChange("")}>Show the full menu</button>
          </div>
        )}
      </div>
    </section>
  );
}
