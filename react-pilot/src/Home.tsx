import { useState } from "react";

const categories = ["For you", "Music", "Gaming", "Movies", "Technology"];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("For you");
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="TITAN AI home">
          <span className="brand-mark">T</span>
          <span>TITAN <b>AI</b></span>
        </a>
        <div className="top-actions">
          <button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label="Toggle search">⌕</button>
          <button className="avatar" aria-label="Profile">U</button>
        </div>
      </header>

      {searchOpen && (
        <form className="search-row" onSubmit={(event) => event.preventDefault()}>
          <input autoFocus placeholder="Search videos, creators and AI tools…" />
          <button type="submit">Search</button>
        </form>
      )}

      <section className="welcome">
        <p className="eyebrow">YOUR WORLD. YOUR CREATIVITY.</p>
        <h1>Discover something <span>extraordinary.</span></h1>
        <p className="subtext">Watch, create and share — all in one place.</p>
      </section>

      <nav className="categories" aria-label="Video categories">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "category active" : "category"}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </nav>

      <section className="feature-card">
        <div>
          <p className="eyebrow">TITAN AI STUDIO</p>
          <h2>Turn your ideas<br />into stories.</h2>
          <p>Create scripts and explore your next big idea with AI.</p>
          <button className="primary-button" onClick={() => alert("Studio pilot preview — no live feature connected yet.")}>Explore AI Studio <span>↗</span></button>
        </div>
        <div className="orb" aria-hidden="true"><span>✦</span></div>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">EXPLORE TITAN</p>
          <h2>{activeCategory === "For you" ? "Made for your feed" : activeCategory}</h2>
        </div>
        <span className="pilot-tag">PILOT PREVIEW</span>
      </section>

      <div className="video-grid">
        <article className="video-card">
          <div className="thumbnail thumb-one"><span>01</span></div>
          <div className="video-meta"><div className="creator-dot">T</div><div><h3>Stories that inspire</h3><p>TITAN Originals · Preview</p></div></div>
        </article>
        <article className="video-card">
          <div className="thumbnail thumb-two"><span>02</span></div>
          <div className="video-meta"><div className="creator-dot">A</div><div><h3>Explore a new world</h3><p>AI Creations · Preview</p></div></div>
        </article>
      </div>

      <footer>React + TypeScript pilot · Separate from the live TITAN AI app</footer>
    </main>
  );
}