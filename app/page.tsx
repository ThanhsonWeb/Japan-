"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Flower2, Heart, Leaf, MapPin, Menu, Moon, Mountain, Music2, Play, RefreshCw, Sparkles, Square, Sun, X } from "lucide-react";

type Destination = {
  id: string; name: string; japanese: string; image: string; alt: string;
  description: string; memory: string; category: string; position?: string;
};

const destinations: Destination[] = [
  { id: "kyoto", name: "Kyoto", japanese: "京都", image: "kyoto-street", alt: "Yasaka Pagoda above Kyoto’s warm, lantern-lit traditional streets at sunset", description: "Old streets. Quiet temples. A slower kind of magic.", memory: "Get a little lost in Kyoto’s old streets.", category: "Traditions", position: "50% 55%" },
  { id: "tokyo", name: "Tokyo", japanese: "東京", image: "tokyo-alley", alt: "A cozy Tokyo Golden Gai alley filled with tiny restaurants and glowing signs", description: "Little alleyways and a million possibilities.", memory: "Find my favorite little corner of Tokyo.", category: "City wanderings" },
  { id: "osaka", name: "Osaka", japanese: "大阪", image: "osaka-castle", alt: "Osaka Castle glowing in golden sunlight above a green canopy", description: "Warm hearts, good food, and golden evenings.", memory: "Watch the last light fall on Osaka Castle.", category: "City wanderings", position: "60% 50%" },
  { id: "hokkaido", name: "Hokkaido", japanese: "北海道", image: "hokkaido-pond", alt: "Autumn trees reflected in the turquoise water of Hokkaido’s Blue Pond", description: "Wide-open skies. Room to breathe and just be.", memory: "Stand still beside Hokkaido’s Blue Pond.", category: "Nature & quiet" },
  { id: "countryside", name: "The countryside", japanese: "田舎", image: "shirakawa-village", alt: "Traditional thatched-roof homes and rice fields in the green mountain village of Shirakawa-go", description: "Small villages. Green mountains. Simple joys.", memory: "Wake up slowly in a mountain village.", category: "Nature & quiet" },
  { id: "fuji", name: "Mount Fuji", japanese: "富士山", image: "fuji-spring", alt: "Snow-capped Mount Fuji beyond a peaceful stream framed by cherry blossoms", description: "A morning beneath the mountain I’ve dreamed of.", memory: "See Mount Fuji through the spring blossoms.", category: "Nature & quiet" },
];
const filters = ["All places", "Nature & quiet", "City wanderings", "Traditions"];
const quotes = [
  "One day, the places you’ve only seen in pictures will be the places you stand.",
  "A little progress today. A quiet street in Japan someday. Keep going.",
  "You don’t have to get there all at once. Just keep taking the next small step.",
  "Some dreams grow slowly, like cherry blossoms waiting for their spring.",
  "Rest when you need to. The dream will still be there in the morning.",
  "Somewhere in your future, you’re watching the sun rise over Japan.",
];
const soundtrack = [
  { label: "Sparkle (Original)", title: "Sparkle (Original Version)", artist: "RADWIMPS", videoId: "MgNItWdfEIU" },
  { label: "Nandemonaiya", title: "Nandemonaiya (Maxone Remix)", artist: "Mone Kamishiraishi", videoId: "D4Fi1YBbzDY" },
  { label: "Sparkle (Movie ver.)", title: "Sparkle (Movie Version)", artist: "RADWIMPS", videoId: "A0at5cAlbZQ" },
];
const storageKey = "japan-view:dream-board:v1";
const validIds = new Set(destinations.map((destination) => destination.id));
const photoCredits = [
  ["Mount Fuji at sunrise", "Steven Lynn", "WJAl9CtgdyA"],
  ["Kyoto", "Roméo A.", "SlIl9eZjWUc"],
  ["Tokyo", "Willian Justen de Vasconcellos", "BGExHldcpz8"],
  ["Osaka", "Jivan Garcha", "O860FE5lkf0"],
  ["Hokkaido", "Jarrett Kow", "1ZOyYPOBn7I"],
  ["Shirakawa-go", "Zion C", "u3nj-jiSGIo"],
  ["Fuji in spring", "Gaku Suyama", "o8c1em1RybI"],
];

function readSaved(value: string | null): string[] {
  if (!value) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? [...new Set(parsed.filter((id): id is string => typeof id === "string" && validIds.has(id)))] : [];
  } catch { return []; }
}

function Brand() {
  return <a className="brand" href="#home" aria-label="Japan View home">
    <span className="brand-symbol" aria-hidden="true"><span /><Mountain size={36} strokeWidth={1.25} /></span>
    <span><span className="brand-name">JAPAN VIEW<span className="brand-dot">.</span></span><span className="brand-tagline">MY DREAM DESTINATION</span></span>
  </a>;
}

function SaveButton({ destination, saved, onToggle }: { destination: Destination; saved: boolean; onToggle: (id: string) => void }) {
  return <button type="button" className={`save-button ${saved ? "is-saved" : ""}`} aria-label={`${saved ? "Remove" : "Save"} ${destination.name}${saved ? " from" : " to"} my dream board`} aria-pressed={saved} onClick={() => onToggle(destination.id)}>
    <Heart size={18} strokeWidth={1.6} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
  </button>;
}

export default function Home() {
  const [saved, setSaved] = useState<string[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [filter, setFilter] = useState("All places");
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [listening, setListening] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const creditsRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === "dark");

    try { setSaved(readSaved(localStorage.getItem(storageKey))); }
    catch { setStorageError(true); }
    setReady(true);
    const sync = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) setSaved(readSaved(event.newValue));
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    setIsDark(next === "dark");
    try { localStorage.setItem("japan-view:theme:v1", next); } catch { /* The current page still updates if storage is unavailable. */ }
  }

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  function toggleSaved(id: string) {
    if (!ready) return;
    const exists = saved.includes(id);
    const next = exists ? saved.filter((item) => item !== id) : [...saved, id];
    setSaved(next);
    setAnnouncement(`${destinations.find((item) => item.id === id)?.name} ${exists ? "removed from" : "added to"} your dream board.`);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStorageError(false); }
    catch { setStorageError(true); }
  }

  const visibleDestinations = destinations.slice(0, 5).filter((destination) => filter === "All places" || destination.category === filter);
  const savedDestinations = saved.flatMap((id) => destinations.find((destination) => destination.id === id) ?? []);
  const activeTrack = soundtrack[trackIndex];

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header" id="home">
      <div className="container masthead">
        <Brand />
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} id="main-navigation" aria-label="Main navigation">
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore Japan</a>
          <a href="#dream-board" onClick={() => setMenuOpen(false)}>My Dream Board</a>
          <a href="#listening" onClick={() => setMenuOpen(false)}>Music for my someday <span className="nav-spark">♫</span></a>
        </nav>
        <a href="#dream-board" className="header-dream-link"><Heart size={15} strokeWidth={1.5} /><span>My little dream</span><span className="header-count">{saved.length > 0 ? saved.length : <ArrowUpRight size={14} />}</span></a>
        <button className="theme-toggle" type="button" aria-label={`Switch to ${isDark ? "light" : "dark"} theme`} aria-pressed={isDark} title={`Switch to ${isDark ? "light" : "dark"} theme`} onClick={toggleTheme}>{isDark ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}</button>
        <button ref={menuButtonRef} className="mobile-menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <Image className="hero-image" src="/images/fuji-hero.webp" alt="Mount Fuji reflected in the still waters of Lake Kawaguchi in the soft light of sunrise" fill priority sizes="100vw" quality={85} />
        <div className="hero-shade" />
        <div className="hero-content container">
          <p className="eyebrow hero-eyebrow"><span /> A PLACE IN MY HEART. A DREAM IN THE MAKING.</p>
          <h1 id="hero-title">One Day,<br /><em>I’ll Be There.</em></h1>
          <p className="hero-subtitle">Every small step brings me closer to Japan.</p>
          <div className="hero-actions"><a className="button button-light" href="#explore">Let’s explore Japan <ArrowUpRight size={17} /></a><a className="hero-secondary" href="#dream-board"><Heart size={16} /> Start my dream board</a></div>
        </div>
        <span className="hero-japanese" lang="ja" aria-hidden="true">いつか、きっと。</span>
        <div className="hero-bottom container"><span className="hero-location"><MapPin size={13} /><span>Lake Kawaguchi, Japan <span className="location-japanese" lang="ja">河口湖</span></span></span><a href="#explore" className="scroll-cue" aria-label="Scroll to explore Japan">A little closer to the dream <ArrowDown size={14} /></a><span className="hero-chapter">35°30′ N &nbsp; 138°45′ E</span></div>
      </section>
      <div className="intention-strip container"><span className="intention-japanese" lang="ja">一歩ずつ</span><span className="intention-line" /><p>Not just a place to go. <em>A feeling to look forward to.</em></p><Leaf size={19} strokeWidth={1.2} /></div>
      <section className="explore-section section-space" id="explore" aria-labelledby="explore-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> THE PLACES THAT CALL TO ME</p><h2 id="explore-title">A little wonder, <em>everywhere.</em></h2></div><p className="section-intro">From lantern-lit lanes to mountains wrapped in mist.<br className="desktop-break" /> There’s a little piece of my dream in every corner.</p></div>
          <div className="explore-toolbar"><div className="filter-list" role="group" aria-label="Filter destinations">{filters.map((item) => <button type="button" key={item} className={`filter-button ${filter === item ? "active" : ""}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><span className="save-hint"><Heart size={13} /> Save a place that speaks to you</span></div>
          <div className="destination-grid" aria-live="polite">{visibleDestinations.map((destination) => <article className={`destination-card destination-${destination.id}`} key={destination.id}>
            <div className="destination-image-wrap"><Image src={`/images/${destination.image}.webp`} alt={destination.alt} fill sizes={destination.id === "countryside" ? "(max-width: 699px) 90vw, (max-width: 1099px) 60vw, 19vw" : "(max-width: 420px) 90vw, (max-width: 699px) 45vw, (max-width: 1099px) 30vw, 19vw"} style={{ objectPosition: destination.position }} /><span className="image-japanese" lang="ja">{destination.japanese}</span><SaveButton destination={destination} saved={saved.includes(destination.id)} onToggle={toggleSaved} /><span className="photo-number">0{destinations.indexOf(destination) + 1}</span></div>
            <div className="destination-card-title"><h3>{destination.name}</h3><ArrowUpRight size={17} strokeWidth={1.25} aria-hidden="true" /></div><p>{destination.description}</p><span className="destination-category">{destination.category === "Nature & quiet" ? <Leaf size={11} /> : <MapPin size={11} />}{destination.category}</span>
          </article>)}</div>
          <div className="explore-footnote"><span className="tiny-sun" /> So many places to fall in love with. All the time in the world to dream.</div>
        </div>
      </section>
      <section className="dream-section section-space" id="dream-board" aria-labelledby="board-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow"><Heart size={12} /> A COLLECTION OF SOMEDAYS</p><h2 id="board-title">My Japan <em>Dream Board.</em></h2></div><div className="board-heading-note"><span className="saved-count"><span className="tiny-sun" />{saved.length} {saved.length === 1 ? "dream" : "dreams"} tucked away</span><p>Little reminders of why I keep going.</p></div></div>
          {storageError && <p className="storage-notice" role="status">Your places are saved for this visit. Browser storage isn’t available, so they may disappear when you leave.</p>}
          {savedDestinations.length ? <div className="dream-grid">{savedDestinations.map((destination, index) => <article className="dream-keepsake" key={destination.id}><span className="keepsake-tape" aria-hidden="true" /><div className="keepsake-image"><Image src={`/images/${destination.image}.webp`} alt={destination.alt} fill sizes="(max-width: 699px) 85vw, (max-width: 1099px) 43vw, 28vw" style={{ objectPosition: destination.position }} /><SaveButton destination={destination} saved onToggle={toggleSaved} /></div><div className="keepsake-caption"><span className="eyebrow">SOMEDAY, NO. {String(index + 1).padStart(2, "0")}</span><span lang="ja">{destination.japanese}</span></div><h3>{destination.memory}</h3><span className="keepsake-location"><MapPin size={11} />{destination.name}, Japan</span></article>)}</div> : <div className="board-empty"><div className="empty-photo-stack" aria-hidden="true"><div className="empty-photo-back" /><div className="empty-photo-front"><Mountain size={42} strokeWidth={0.8} /><Heart size={14} /></div><span>your first someday</span></div><div className="empty-note"><h3>Every journey begins <em>with a little dreaming.</em></h3><p>Tap the heart on a place you love.<br />We’ll keep it here, waiting for your someday.</p><a href="#explore" className="text-link">Find my first dream <ArrowUpRight size={15} /></a></div><span className="board-watermark" lang="ja" aria-hidden="true">夢</span></div>}
          <div className="board-bottom"><span><Check size={12} /> A little collection, kept just for you.</span><span>Today a dream. Someday a memory.</span></div>
        </div>
      </section>
      <section className="listening-section container" id="listening" aria-labelledby="listening-title">
        <div className="listening-inner">
          <div className="listening-copy">
            <p className="eyebrow"><span className="listening-sparkle">✳</span> A SONG FOR MY SOMEDAY</p>
            <h2 id="listening-title">When the dream has <em>a soundtrack.</em></h2>
            <p className="listening-description">Some feelings already sound like somewhere you haven’t been yet. A little music from <em>Your Name</em> for the journey ahead.</p>
            <div className="track-picker" role="group" aria-label="Choose a song">
              {soundtrack.map((track, index) => <button key={track.videoId} type="button" className={`track-choice ${trackIndex === index ? "is-selected" : ""}`} aria-pressed={trackIndex === index} onClick={() => setTrackIndex(index)}>{track.label}</button>)}
            </div>
            <p className="listening-track"><span className="track-dot" /> “{activeTrack.title}” <span className="track-separator">·</span> {activeTrack.artist}</p>
            <button className="listening-button" type="button" aria-expanded={listening} aria-controls="listening-player" onClick={() => setListening(!listening)}>{listening ? <><Square size={13} fill="currentColor" /> Close the music</> : <><Play size={15} fill="currentColor" /> Play my someday song</>}</button>
            <a className="listening-source" href={`https://www.youtube.com/watch?v=${activeTrack.videoId}`} target="_blank" rel="noreferrer">Open this song on YouTube <ArrowUpRight size={12} /></a>
          </div>
          <div className="vinyl-art" aria-hidden="true"><span className="vinyl-ring vinyl-ring-one" /><span className="vinyl-ring vinyl-ring-two" /><span className="vinyl-label"><Music2 size={23} strokeWidth={1.2} /><span lang="ja">君の名は。</span></span><span className="vinyl-note">A LITTLE MUSIC<br />FOR THE LONG WAY HOME</span></div>
          {listening && <div className="listening-player" id="listening-player"><iframe key={activeTrack.videoId} src={`https://www.youtube-nocookie.com/embed/${activeTrack.videoId}?autoplay=1&rel=0`} title={`${activeTrack.title} by ${activeTrack.artist}, on YouTube`} allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" loading="eager" allowFullScreen /></div>}
        </div>
      </section>
      <section className="fuji-interlude container section-space" aria-labelledby="fuji-title"><div className="interlude-image"><Image src="/images/fuji-spring.webp" alt={destinations[5].alt} fill sizes="(max-width: 699px) 90vw, 48vw" /><span className="interlude-image-caption"><MapPin size={11} /> A spring morning beneath Fuji</span></div><div className="interlude-copy"><span className="eyebrow">A SMALL NOTE TO MY FUTURE SELF</span><h2 id="fuji-title">I hope you stop<br />and <em>take it all in.</em></h2><p>The cool morning air. The quiet of an unfamiliar street. That first glimpse of Mount Fuji. I hope you remember how long you dreamed of this.</p><p>And I hope you feel proud of every small step that brought you here.</p><button type="button" className={`text-link ${saved.includes("fuji") ? "saved-text" : ""}`} aria-pressed={saved.includes("fuji")} onClick={() => toggleSaved("fuji")}><Heart size={15} fill={saved.includes("fuji") ? "currentColor" : "none"} />{saved.includes("fuji") ? "Fuji is on my dream board" : "Keep this little dream"}<ArrowUpRight size={15} /></button><span className="interlude-signature">With love, me.</span></div></section>
      <section className="motivation-section" id="motivation" aria-labelledby="motivation-title"><div className="container motivation-inner"><Flower2 className="motivation-flower" size={34} strokeWidth={1} aria-hidden="true" /><h2 id="motivation-title" className="eyebrow">A LITTLE ENCOURAGEMENT FOR TODAY</h2><div className="quote-container" aria-live="polite" aria-atomic="true"><blockquote key={quoteIndex}>“{quotes[quoteIndex]}”</blockquote></div><p className="quote-note">A reminder for the journey · Japan View</p><button type="button" className="quote-button" onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}><RefreshCw size={13} /> Another little reminder</button><span className="motivation-decoration" lang="ja" aria-hidden="true">いつか</span></div></section>
      <div className="closing-note container"><Sparkles size={16} strokeWidth={1.3} /><p>Keep learning. Keep growing. <em>Japan is waiting.</em></p><span lang="ja">またね、日本。</span></div>
    </main>
    <footer className="site-footer"><div className="container footer-main"><Brand /><p>Made of little hopes & a very big dream.</p><a href="#home" className="back-to-top">Back to the beginning <ArrowUp size={13} /></a></div><div className="container footer-bottom"><span>JAPAN VIEW — My Dream Destination</span><button type="button" onClick={() => creditsRef.current?.showModal()}>A thank you to the photographers <ArrowUpRight size={11} /></button><span className="footer-japanese" lang="ja">夢は、少しずつ現実に。</span></div></footer>
    <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    <dialog ref={creditsRef} className="credits-dialog" aria-labelledby="credits-title" onClick={(event) => { if (event.target === event.currentTarget) creditsRef.current?.close(); }}><div className="credits-content"><button type="button" className="dialog-close" aria-label="Close photo credits" onClick={() => creditsRef.current?.close()}><X size={21} /></button><p className="eyebrow">THE PEOPLE BEHIND THE VIEW</p><h2 id="credits-title">A little <em>thank you.</em></h2><p>Real photographs, generously shared. Each one brings the dream a little closer.</p><ul>{photoCredits.map(([place, photographer, id]) => <li key={id}>{place} — <a href={`https://unsplash.com/photos/${id}`} target="_blank" rel="noreferrer">{photographer} / Unsplash ↗</a></li>)}</ul><a className="text-link" href="https://unsplash.com/license" target="_blank" rel="noreferrer">Shared under the Unsplash License <ArrowUpRight size={14} /></a></div></dialog>
  </>;
}
