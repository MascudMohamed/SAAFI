import { useRef } from "react";
import { Search, X } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  const inputRef = useRef(null);
  const clear = () => {
    onChange("");
    inputRef.current?.focus();
  };
  return (
    <form className="search" role="search" onSubmit={(event) => { event.preventDefault(); inputRef.current?.blur(); }}>
      <Search size={19} aria-hidden="true" />
      <input
        ref={inputRef}
        id="menu-search"
        type="text"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Search for a dish"
        aria-label="Search for a dish"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button type="button" className="search-clear" onClick={clear} aria-label="Clear search"><X size={18} /></button>
      )}
    </form>
  );
}
