import { useMemo, useState } from "react";
import type { FormEvent } from "react";

const categories = ["For you", "Music", "Gaming", "Movies", "Technology"];

const sampleVideos = [
  { id: 1, title: "Stories that inspire", creator: "TITAN Originals", category: "Movies", initials: "T", style: "thumb-one" },
  { id: 2, title: "Explore a new world", creator: "AI Creations", category: "Technology", initials: "A", style: "thumb-two" },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("For you");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState("");

  const visibleVideos = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return sampleVideos.filter((video) => {
      const matchesCategory = activeCategory === "For you" || video.category === activeCategory;
      const matchesSearch = !query || `${video.title} ${video.creator} ${video.category}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(searchQuery.trim() ? `Showing pilot results for “${searchQuery.trim()}”.` : "Enter a word to search the pilot videos.");
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="TITAN AI home">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>TITAN <b>AI</b></span>
        </a>
        <div className="top-actions">
          <button className="icon-button" type="button" onClick={() => { setSearchOpen((open) => !open); setNotice(""); }} aria-label={searchOpen ? "Close search" : "Open search"} aria-expanded={searchOpen}>⌕</button>
          <span className="avatar" aria-label="Pilot profile">U</span>
        </div>
      </header>

      {searchOpen && (
        <form className="search-row" role="search" onSubmit={handleSearch}>
          <label className="sr-only" htmlFor="pilot-search">Search videos, creators and AI tools</label>
          <input id="pilot-search" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Search videos and creators…" />
          <button type="submit">Search</button>
        </form>
      )}

      {notice && <p className="notice" role="status">{notice}</p>}

      <section className="welcome">
        <p className="eyebrow">YOUR WORLD. YOUR CREATIVITY.</p>
        <h1>Discover something <span>extraordinary.</span></h1>
        <p className="subtext">Watch, create and share — all in one place.</p>
      </section>

      <nav className="categories" aria-label="Video categories">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={activeCategory === category ? "category active" : "category"}
            aria-pressed={activeCategory === category}
            onClick={() => { setActiveCategory(category); setNotice(""); }}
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
          <button className="primary-button" type="button" onClick={() => setNotice("AI Studio is a design preview. Its real AI services will be connected in a later phase.")}>Explore AI Studio <span aria-hidden="true">↗</span></button>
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

      {visibleVideos.length > 0 ? (
        <div className="video-grid">
          {visibleVideos.map((video) => (
            <article className="video-card" key={video.id}>
              <div className={`thumbnail ${video.style}`} aria-label={`${video.category} sample thumbnail`}><span>{String(video.id).padStart(2, "0")}</span></div>
              <div className="video-meta"><div className="creator-dot" aria-hidden="true">{video.initials}</div><div><h3>{video.title}</h3><p>{video.creator} · Preview</p></div></div>
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">No pilot videos match this selection yet.</p>
      )}

      <footer>React + TypeScript pilot · Sample content only · Separate from the live TITAN AI app</footer>
    </main>
  );
}