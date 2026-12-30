import { useEffect, useState } from "react";
import { Menu, Search, X } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#menu", label: "Our Menu" },
  { href: "#story", label: "Our Story" },
  { href: "#visit", label: "Visit Us" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToSearch = () => {
    setOpen(false);
    // Focus first: iPhones only open the keyboard during the tap itself.
    document.getElementById("menu-search")?.focus({ preventScroll: true });
    document.getElementById("menu")?.scrollIntoView();
  };

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        <a href="#home" className="navbar-logo" aria-label="Saafi Delights Coffee • Kitchen, home" onClick={() => setOpen(false)}>
          <img src="/images/saafi-delights-emblem.webp" alt="" width="326" height="258" />
          <span>Saafi</span>
        </a>
        <nav id="site-nav" className={`navbar-links ${open ? "is-open" : ""}`} aria-label="Main">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
        </nav>
        <div className="navbar-actions">
          <button type="button" className="icon-button" onClick={goToSearch} aria-label="Search the menu">
            <Search size={20} />
          </button>
          <button
            type="button"
            className="icon-button navbar-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="site-nav"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
