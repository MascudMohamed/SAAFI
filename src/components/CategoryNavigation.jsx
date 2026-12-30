import { useEffect, useRef } from "react";

export default function CategoryNavigation({ categories, active, onSelect }) {
  const listRef = useRef(null);

  // Keep the chosen category in view inside the scrollable strip.
  useEffect(() => {
    const list = listRef.current;
    const button = list?.querySelector('[aria-pressed="true"]');
    if (!button) return;
    list.scrollTo({ left: button.offsetLeft - (list.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="categories" aria-label="Menu categories">
      <div className="categories-list" ref={listRef}>
        {[{ id: "all", name: "All" }, ...categories].map((category) => (
          <button key={category.id} type="button" aria-pressed={active === category.id} onClick={() => onSelect(category.id)}>
            {category.name}
          </button>
        ))}
      </div>
    </nav>
  );
}
