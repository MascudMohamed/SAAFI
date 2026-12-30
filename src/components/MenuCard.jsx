import { memo } from "react";
import { formatPrice } from "../data/menu.js";

function MenuCard({ item, onOpen }) {
  return (
    <article className="card">
      <div className="card-photo">
        <img
          src={item.thumbnail}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          width="640"
          height="480"
        />
      </div>
      <div className="card-body">
        <h4>{item.name}</h4>
        <p className="card-description">{item.description}</p>
        <div className="card-footer">
          <span className={item.price === null ? "price price-request" : "price"}>{formatPrice(item)}</span>
          {/* The button's hit area covers the whole card (see styles.css). */}
          <button type="button" className="card-open" onClick={() => onOpen(item)} aria-label={`View details for ${item.name}`}>
            <span aria-hidden="true">View details</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(MenuCard);
