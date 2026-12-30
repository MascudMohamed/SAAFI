import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Introduction from "./components/Introduction.jsx";
import MenuSection from "./components/MenuSection.jsx";
import MenuModal from "./components/MenuModal.jsx";
import RestaurantExperience from "./components/RestaurantExperience.jsx";
import ClosingBanner from "./components/ClosingBanner.jsx";
import Footer from "./components/Footer.jsx";
import { allItems } from "./data/menu.js";

// Only the owner opens this page, so guests never download the QR code library.
const QrPage = lazy(() => import("./components/QrPage.jsx"));

const QR_HASH = "#qr-code";

export default function App() {
  const [showQr, setShowQr] = useState(window.location.hash === QR_HASH);
  const [query, setQuery] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const onHashChange = () => {
      setShowQr(window.location.hash === QR_HASH);
      if (window.location.hash === QR_HASH) window.scrollTo(0, 0);
    };
    // The phone's back button closes an open dish instead of leaving the menu.
    const onPopState = () => setSelectedItem(null);
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  const openItem = useCallback((item) => {
    window.history.pushState({ dish: item.id }, "");
    setSelectedItem(item);
  }, []);
  const closeItem = useCallback(() => {
    if (window.history.state?.dish) window.history.back();
    else setSelectedItem(null);
  }, []);

  const results = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return null;
    return allItems.filter((item) => {
      const name = item.name.toLowerCase();
      return words.every((word) => name.includes(word));
    });
  }, [query]);

  if (showQr) {
    return (
      <Suspense fallback={<p className="loading">Loading…</p>}>
        <QrPage />
      </Suspense>
    );
  }

  return (
    <>
      <a className="skip-link" href="#menu">Skip to the menu</a>
      <Navbar />
      <main>
        <Hero />
        <Introduction />
        <MenuSection query={query} onQueryChange={setQuery} results={results} onOpenItem={openItem} />
        <RestaurantExperience />
        <ClosingBanner />
      </main>
      <Footer />
      {selectedItem && <MenuModal item={selectedItem} onClose={closeItem} />}
    </>
  );
}
