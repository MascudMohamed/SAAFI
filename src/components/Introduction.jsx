export default function Introduction() {
  return (
    <section id="story" className="intro container">
      <div className="intro-photo">
        <img src="/images/story.webp" alt="A cup of coffee served with a slice of cake" loading="lazy" width="1000" height="1100" />
      </div>
      <div className="intro-text">
        <h2>Welcome to Saafi Delights</h2>
        <p>From the first cup to the last bite, find something lovely to linger over.</p>
        <a className="text-link" href="#menu">See what we serve</a>
      </div>
    </section>
  );
}
