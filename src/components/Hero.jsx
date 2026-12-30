export default function Hero() {
  return (
    <section id="home" className="hero">
      <picture>
        <source media="(max-width: 800px)" srcSet="/images/hero-800.webp" />
        <img className="hero-image" src="/images/hero.webp" alt="A dining table filled with shared dishes" fetchpriority="high" />
      </picture>
      <div className="container hero-content">
        <h1>Good Food. Beautiful Moments.</h1>
        <p>Discover a thoughtful selection of comforting favourites, fresh flavours and memorable meals.</p>
        <a className="button button-gold" href="#menu">Explore Our Menu</a>
      </div>
    </section>
  );
}
