import MenuCard from "./MenuCard.jsx";

export default function MenuGrid({ title, items, onOpenItem }) {
  return (
    <section className="menu-group" aria-label={title}>
      <h3>{title}</h3>
      <div className="menu-grid">
        {items.map((item) => <MenuCard key={item.id} item={item} onOpen={onOpenItem} />)}
      </div>
    </section>
  );
}
