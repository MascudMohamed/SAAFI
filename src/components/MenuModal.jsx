import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { formatPrice } from "../data/menu.js";

const CLOSE_MS = 200; // matches the closing animation in styles.css

export default function MenuModal({ item, onClose }) {
  const dialogRef = useRef(null);
  const [closing, setClosing] = useState(false);

  // showModal() gives us focus trapping, Escape and an inert background.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add("no-scroll");
    return () => {
      document.documentElement.classList.remove("no-scroll");
      dialog.close();
    };
  }, []);

  useEffect(() => {
    if (!closing) return undefined;
    const timer = setTimeout(onClose, CLOSE_MS);
    return () => clearTimeout(timer);
  }, [closing, onClose]);

  const close = () => setClosing(true);

  return (
    <dialog
      ref={dialogRef}
      className={`modal ${closing ? "is-closing" : ""}`}
      aria-labelledby="modal-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === dialogRef.current) close(); }}
    >
      <div className="modal-panel">
        <button type="button" className="modal-close" onClick={close} aria-label="Close"><X size={20} /></button>
        <img className="modal-photo" src={item.image} alt={item.alt} width="1200" height="900" />
        <div className="modal-body">
          <p className="modal-category">{item.category}</p>
          <h2 id="modal-title">{item.name}</h2>
          <p className="price">{formatPrice(item)}</p>
          <p>{item.description}</p>
          {item.options && (
            <div className="modal-options">
              <h3>{item.optionsLabel}</h3>
              <ul>{item.options.map((option) => <li key={option}>{option}</li>)}</ul>
            </div>
          )}
          <p className="modal-note">Photo is a serving suggestion. Please tell our team about any allergies.</p>
        </div>
      </div>
    </dialog>
  );
}
