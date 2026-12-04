"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Flower2, Heart, Leaf, MapPin, Menu, Moon, Mountain, Music2, Play, RefreshCw, Sparkles, Square, Sun, X } from "lucide-react";

type Destination = {
  id: string; name: string; japanese: string; image: string; alt: string;
  description: string; memory: string; category: string; position?: string;
};

const destinations: Destination[] = [
  { id: "kyoto", name: "Kyoto", japanese: "京都", image: "kyoto-street", alt: "Chùa Yasaka giữa những con phố cổ ấm áp, lung linh đèn lồng ở Kyoto lúc hoàng hôn", description: "Phố xưa, chùa yên bình và nhịp sống chậm đầy thi vị.", memory: "Thong thả dạo bước trên những con phố cổ Kyoto.", category: "Văn hóa truyền thống", position: "50% 55%" },
  { id: "tokyo", name: "Tokyo", japanese: "東京", image: "tokyo-alley", alt: "Con hẻm Golden Gai ấm cúng ở Tokyo, với những quán ăn nhỏ và biển hiệu rực sáng", description: "Những con hẻm nhỏ và vô vàn điều đang chờ khám phá.", memory: "Tìm một góc nhỏ yêu thích giữa lòng Tokyo.", category: "Dạo phố" },
  { id: "osaka", name: "Osaka", japanese: "大阪", image: "osaka-castle", alt: "Lâu đài Osaka rực nắng vàng giữa tán cây xanh", description: "Con người thân thiện, món ngon hấp dẫn và chiều vàng dịu dàng.", memory: "Ngắm nắng cuối ngày buông trên lâu đài Osaka.", category: "Dạo phố", position: "60% 50%" },
  { id: "hokkaido", name: "Hokkaido", japanese: "北海道", image: "hokkaido-pond", alt: "Rừng cây mùa thu soi bóng xuống làn nước xanh ngọc của hồ Xanh ở Hokkaido", description: "Trời cao khoáng đạt, lòng cũng nhẹ tênh và bình yên.", memory: "Dừng chân bên hồ Xanh yên ả ở Hokkaido.", category: "Thiên nhiên & bình yên" },
  { id: "countryside", name: "Miền quê Nhật Bản", japanese: "田舎", image: "shirakawa-village", alt: "Những ngôi nhà mái tranh truyền thống và ruộng lúa ở làng miền núi Shirakawa-go xanh mát", description: "Làng nhỏ, núi xanh và những niềm vui giản dị.", memory: "Thức dậy thật chậm giữa một ngôi làng miền núi.", category: "Thiên nhiên & bình yên" },
  { id: "fuji", name: "Núi Phú Sĩ", japanese: "富士山", image: "fuji-spring", alt: "Núi Phú Sĩ phủ tuyết phía sau dòng suối yên bình và những cành hoa anh đào", description: "Buổi sớm dưới chân ngọn núi mình hằng mơ ước.", memory: "Ngắm núi Phú Sĩ qua mùa hoa anh đào.", category: "Thiên nhiên & bình yên" },
];
const filters = ["Tất cả địa điểm", "Thiên nhiên & bình yên", "Dạo phố", "Văn hóa truyền thống"];
const quotes = [
  "Một ngày nào đó, nơi bạn chỉ thấy qua ảnh sẽ là nơi bạn đang đứng.",
  "Hôm nay tiến thêm một chút. Rồi một ngày, bạn sẽ dạo bước trên con phố Nhật Bản yên bình.",
  "Bạn không cần đến đích ngay lập tức. Cứ tiếp tục từng bước nhỏ thôi.",
  "Có những ước mơ lớn dần như hoa anh đào chờ ngày xuân đến.",
  "Hãy nghỉ ngơi khi cần. Sáng mai, ước mơ ấy vẫn ở đó.",
  "Ở một ngày trong tương lai, bạn đang ngắm mặt trời lên trên đất Nhật.",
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
  return <a className="brand" href="#home" aria-label="Trang chủ Japan View">
    <span className="brand-symbol" aria-hidden="true"><span /><Mountain size={36} strokeWidth={1.25} /></span>
    <span><span className="brand-name">JAPAN VIEW<span className="brand-dot">.</span></span><span className="brand-tagline">ĐIỂM ĐẾN TRONG MƠ</span></span>
  </a>;
}

function SaveButton({ destination, saved, onToggle }: { destination: Destination; saved: boolean; onToggle: (id: string) => void }) {
  return <button type="button" className={`save-button ${saved ? "is-saved" : ""}`} aria-label={`${saved ? "Bỏ" : "Lưu"} ${destination.name} ${saved ? "khỏi" : "vào"} danh sách ước mơ`} aria-pressed={saved} onClick={() => onToggle(destination.id)}>
    <Heart size={18} strokeWidth={1.6} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
  </button>;
}

export default function Home() {
  const [saved, setSaved] = useState<string[]>([]);
  const [isDark, setIsDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [filter, setFilter] = useState("Tất cả địa điểm");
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
    setAnnouncement(`Đã ${exists ? "bỏ" : "thêm"} ${destinations.find((item) => item.id === id)?.name} ${exists ? "khỏi" : "vào"} danh sách ước mơ.`);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); setStorageError(false); }
    catch { setStorageError(true); }
  }

  const visibleDestinations = destinations.slice(0, 5).filter((destination) => filter === "Tất cả địa điểm" || destination.category === filter);
  const savedDestinations = saved.flatMap((id) => destinations.find((destination) => destination.id === id) ?? []);
  const activeTrack = soundtrack[trackIndex];

  return <>
    <a className="skip-link" href="#main">Chuyển đến nội dung</a>
    <header className="site-header" id="home">
      <div className="container masthead">
        <Brand />
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} id="main-navigation" aria-label="Điều hướng chính">
          <a href="#explore" onClick={() => setMenuOpen(false)}>Khám phá Nhật Bản</a>
          <a href="#dream-board" onClick={() => setMenuOpen(false)}>Bảng ước mơ</a>
          <a href="#listening" onClick={() => setMenuOpen(false)}>Giai điệu cho ngày mai <span className="nav-spark">♫</span></a>
        </nav>
        <a href="#dream-board" className="header-dream-link"><Heart size={15} strokeWidth={1.5} /><span>Ước mơ nhỏ</span><span className="header-count">{saved.length > 0 ? saved.length : <ArrowUpRight size={14} />}</span></a>
        <button className="theme-toggle" type="button" aria-label={`Chuyển sang giao diện ${isDark ? "sáng" : "tối"}`} aria-pressed={isDark} title={`Chuyển sang giao diện ${isDark ? "sáng" : "tối"}`} onClick={toggleTheme}>{isDark ? <Sun size={18} strokeWidth={1.7} /> : <Moon size={18} strokeWidth={1.7} />}</button>
        <button ref={menuButtonRef} className="mobile-menu-button" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={menuOpen ? "Đóng menu" : "Mở menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={23} /> : <Menu size={23} />}</button>
      </div>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <Image className="hero-image" src="/images/fuji-hero.webp" alt="Núi Phú Sĩ soi bóng trên mặt hồ Kawaguchi tĩnh lặng trong ánh bình minh dịu nhẹ" fill priority sizes="100vw" quality={85} />
        <div className="hero-shade" />
        <div className="hero-content container">
          <p className="eyebrow hero-eyebrow"><span /> NHẬT BẢN TRONG TIM. ƯỚC MƠ ĐANG THÀNH HÌNH.</p>
          <h1 id="hero-title">Một ngày,<br /><em>mình sẽ đến.</em></h1>
          <p className="hero-subtitle">Mỗi bước nhỏ đưa mình đến gần Nhật Bản hơn.</p>
          <div className="hero-actions"><a className="button button-light" href="#explore">Cùng khám phá Nhật Bản <ArrowUpRight size={17} /></a><a className="hero-secondary" href="#dream-board"><Heart size={16} /> Tạo bảng ước mơ</a></div>
        </div>
        <span className="hero-japanese" lang="ja" aria-hidden="true">いつか、きっと。</span>
        <div className="hero-bottom container"><span className="hero-location"><MapPin size={13} /><span>Hồ Kawaguchi, Nhật Bản <span className="location-japanese" lang="ja">河口湖</span></span></span><a href="#explore" className="scroll-cue" aria-label="Cuộn xuống khám phá Nhật Bản">Gần hơn với ước mơ một chút <ArrowDown size={14} /></a><span className="hero-chapter">35°30′ N &nbsp; 138°45′ E</span></div>
      </section>
      <div className="intention-strip container"><span className="intention-japanese" lang="ja">一歩ずつ</span><span className="intention-line" /><p>Không chỉ là một nơi để đến. <em>Mà là niềm mong chờ dịu dàng.</em></p><Leaf size={19} strokeWidth={1.2} /></div>
      <section className="explore-section section-space" id="explore" aria-labelledby="explore-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> NHỮNG MIỀN ĐẤT ĐANG VẪY GỌI</p><h2 id="explore-title">Muôn nơi <em>đều có điều kỳ diệu.</em></h2></div><p className="section-intro">Từ con phố đèn lồng đến núi non ẩn trong sương.<br className="desktop-break" /> Góc nào cũng có một phần ước mơ của mình.</p></div>
          <div className="explore-toolbar"><div className="filter-list" role="group" aria-label="Lọc địa điểm">{filters.map((item) => <button type="button" key={item} className={`filter-button ${filter === item ? "active" : ""}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div><span className="save-hint"><Heart size={13} /> Lưu nơi chốn khiến bạn rung động</span></div>
          <div className="destination-grid" aria-live="polite">{visibleDestinations.map((destination) => <article className={`destination-card destination-${destination.id}`} key={destination.id}>
            <div className="destination-image-wrap"><Image src={`/images/${destination.image}.webp`} alt={destination.alt} fill sizes={destination.id === "countryside" ? "(max-width: 699px) 90vw, (max-width: 1099px) 60vw, 19vw" : "(max-width: 420px) 90vw, (max-width: 699px) 45vw, (max-width: 1099px) 30vw, 19vw"} style={{ objectPosition: destination.position }} /><span className="image-japanese" lang="ja">{destination.japanese}</span><SaveButton destination={destination} saved={saved.includes(destination.id)} onToggle={toggleSaved} /><span className="photo-number">0{destinations.indexOf(destination) + 1}</span></div>
            <div className="destination-card-title"><h3>{destination.name}</h3><ArrowUpRight size={17} strokeWidth={1.25} aria-hidden="true" /></div><p>{destination.description}</p><span className="destination-category">{destination.category === "Thiên nhiên & bình yên" ? <Leaf size={11} /> : <MapPin size={11} />}{destination.category}</span>
          </article>)}</div>
          <div className="explore-footnote"><span className="tiny-sun" /> Bao miền đất đáng để thương. Và thật nhiều thời gian để mơ.</div>
        </div>
      </section>
      <section className="dream-section section-space" id="dream-board" aria-labelledby="board-title">
        <div className="container">
          <div className="section-heading"><div><p className="eyebrow"><Heart size={12} /> GOM GÓP NHỮNG NGÀY MAI</p><h2 id="board-title">Bảng <em>ước mơ Nhật Bản.</em></h2></div><div className="board-heading-note"><span className="saved-count"><span className="tiny-sun" />{saved.length} ước mơ đang được lưu</span><p>Nhắc mình nhớ vì sao vẫn luôn cố gắng.</p></div></div>
          {storageError && <p className="storage-notice" role="status">Các địa điểm vẫn được lưu trong lần truy cập này. Trình duyệt hiện không hỗ trợ lưu trữ, nên danh sách có thể mất khi bạn rời trang.</p>}
          {savedDestinations.length ? <div className="dream-grid">{savedDestinations.map((destination, index) => <article className="dream-keepsake" key={destination.id}><span className="keepsake-tape" aria-hidden="true" /><div className="keepsake-image"><Image src={`/images/${destination.image}.webp`} alt={destination.alt} fill sizes="(max-width: 699px) 85vw, (max-width: 1099px) 43vw, 28vw" style={{ objectPosition: destination.position }} /><SaveButton destination={destination} saved onToggle={toggleSaved} /></div><div className="keepsake-caption"><span className="eyebrow">MỘT NGÀY NÀO ĐÓ, SỐ {String(index + 1).padStart(2, "0")}</span><span lang="ja">{destination.japanese}</span></div><h3>{destination.memory}</h3><span className="keepsake-location"><MapPin size={11} />{destination.name}, Nhật Bản</span></article>)}</div> : <div className="board-empty"><div className="empty-photo-stack" aria-hidden="true"><div className="empty-photo-back" /><div className="empty-photo-front"><Mountain size={42} strokeWidth={0.8} /><Heart size={14} /></div><span>ước mơ đầu tiên</span></div><div className="empty-note"><h3>Hành trình nào cũng bắt đầu <em>bằng một chút mộng mơ.</em></h3><p>Chạm vào trái tim ở nơi bạn yêu thích.<br />Mình sẽ lưu lại đây, chờ ngày bạn đặt chân đến.</p><a href="#explore" className="text-link">Tìm ước mơ đầu tiên <ArrowUpRight size={15} /></a></div><span className="board-watermark" lang="ja" aria-hidden="true">夢</span></div>}
          <div className="board-bottom"><span><Check size={12} /> Góc nhỏ dành riêng cho những ước mơ của bạn.</span><span>Hôm nay là ước mơ. Ngày mai thành kỷ niệm.</span></div>
        </div>
      </section>
      <section className="listening-section container" id="listening" aria-labelledby="listening-title">
        <div className="listening-inner">
          <div className="listening-copy">
            <p className="eyebrow"><span className="listening-sparkle">✳</span> GIAI ĐIỆU CHO NGÀY MÌNH ĐẶT CHÂN ĐẾN</p>
            <h2 id="listening-title">Khi ước mơ có <em>giai điệu riêng.</em></h2>
            <p className="listening-description">Có những cảm xúc nghe như một nơi ta chưa từng đến. Cùng nghe chút nhạc từ <em>Your Name</em> trên hành trình phía trước nhé.</p>
            <div className="track-picker" role="group" aria-label="Chọn bài hát">
              {soundtrack.map((track, index) => <button key={track.videoId} type="button" className={`track-choice ${trackIndex === index ? "is-selected" : ""}`} aria-pressed={trackIndex === index} onClick={() => setTrackIndex(index)}>{track.label}</button>)}
            </div>
            <p className="listening-track"><span className="track-dot" /> “{activeTrack.title}” <span className="track-separator">·</span> {activeTrack.artist}</p>
            <button className="listening-button" type="button" aria-expanded={listening} aria-controls="listening-player" onClick={() => setListening(!listening)}>{listening ? <><Square size={13} fill="currentColor" /> Tắt nhạc</> : <><Play size={15} fill="currentColor" /> Phát bài hát cho ngày mai</>}</button>
            <a className="listening-source" href={`https://www.youtube.com/watch?v=${activeTrack.videoId}`} target="_blank" rel="noreferrer">Mở bài hát trên YouTube <ArrowUpRight size={12} /></a>
          </div>
          <div className="vinyl-art" aria-hidden="true"><span className="vinyl-ring vinyl-ring-one" /><span className="vinyl-ring vinyl-ring-two" /><span className="vinyl-label"><Music2 size={23} strokeWidth={1.2} /><span lang="ja">君の名は。</span></span><span className="vinyl-note">MỘT CHÚT GIAI ĐIỆU<br />CHO HÀNH TRÌNH DÀI</span></div>
          {listening && <div className="listening-player" id="listening-player"><iframe key={activeTrack.videoId} src={`https://www.youtube-nocookie.com/embed/${activeTrack.videoId}?autoplay=1&rel=0`} title={`${activeTrack.title} by ${activeTrack.artist}, on YouTube`} allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" loading="eager" allowFullScreen /></div>}
        </div>
      </section>
      <section className="fuji-interlude container section-space" aria-labelledby="fuji-title"><div className="interlude-image"><Image src="/images/fuji-spring.webp" alt={destinations[5].alt} fill sizes="(max-width: 699px) 90vw, 48vw" /><span className="interlude-image-caption"><MapPin size={11} /> Sớm xuân dưới chân núi Phú Sĩ</span></div><div className="interlude-copy"><span className="eyebrow">ĐÔI DÒNG GỬI MÌNH CỦA NGÀY MAI</span><h2 id="fuji-title">Mong bạn sẽ dừng lại<br />và <em>ngắm nhìn thật lâu.</em></h2><p>Không khí sớm mai mát lành. Con phố lạ yên tĩnh. Và khoảnh khắc đầu tiên nhìn thấy núi Phú Sĩ. Mong bạn vẫn nhớ mình đã mơ về điều này lâu đến nhường nào.</p><p>Mong bạn tự hào về từng bước nhỏ đã đưa mình đến đây.</p><button type="button" className={`text-link ${saved.includes("fuji") ? "saved-text" : ""}`} aria-pressed={saved.includes("fuji")} onClick={() => toggleSaved("fuji")}><Heart size={15} fill={saved.includes("fuji") ? "currentColor" : "none"} />{saved.includes("fuji") ? "Đã lưu Phú Sĩ vào bảng ước mơ" : "Lưu lại ước mơ nhỏ này"}<ArrowUpRight size={15} /></button><span className="interlude-signature">Thương gửi, mình.</span></div></section>
      <section className="motivation-section" id="motivation" aria-labelledby="motivation-title"><div className="container motivation-inner"><Flower2 className="motivation-flower" size={34} strokeWidth={1} aria-hidden="true" /><h2 id="motivation-title" className="eyebrow">MỘT LỜI ĐỘNG VIÊN NHỎ HÔM NAY</h2><div className="quote-container" aria-live="polite" aria-atomic="true"><blockquote key={quoteIndex}>“{quotes[quoteIndex]}”</blockquote></div><p className="quote-note">Lời nhắc trên hành trình · Japan View</p><button type="button" className="quote-button" onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}><RefreshCw size={13} /> Một lời nhắn nữa nhé</button><span className="motivation-decoration" lang="ja" aria-hidden="true">いつか</span></div></section>
      <div className="closing-note container"><Sparkles size={16} strokeWidth={1.3} /><p>Tiếp tục học hỏi, tiếp tục lớn lên. <em>Nhật Bản đang chờ.</em></p><span lang="ja">またね、日本。</span></div>
    </main>
    <footer className="site-footer"><div className="container footer-main"><Brand /><p>Gom góp những hy vọng nhỏ, nuôi dưỡng một ước mơ lớn.</p><a href="#home" className="back-to-top">Trở về đầu trang <ArrowUp size={13} /></a></div><div className="container footer-bottom"><span>JAPAN VIEW — Điểm đến trong mơ</span><button type="button" onClick={() => creditsRef.current?.showModal()}>Lời cảm ơn các nhiếp ảnh gia <ArrowUpRight size={11} /></button><span className="footer-japanese" lang="ja">夢は、少しずつ現実に。</span></div></footer>
    <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
    <dialog ref={creditsRef} className="credits-dialog" aria-labelledby="credits-title" onClick={(event) => { if (event.target === event.currentTarget) creditsRef.current?.close(); }}><div className="credits-content"><button type="button" className="dialog-close" aria-label="Đóng thông tin ảnh" onClick={() => creditsRef.current?.close()}><X size={21} /></button><p className="eyebrow">NHỮNG NGƯỜI TẠO NÊN KHUNG CẢNH</p><h2 id="credits-title">Xin gửi lời <em>cảm ơn.</em></h2><p>Những bức ảnh chân thực được chia sẻ đầy hào phóng. Mỗi khung hình đưa ước mơ đến gần hơn.</p><ul>{photoCredits.map(([place, photographer, id]) => <li key={id}>{place} — <a href={`https://unsplash.com/photos/${id}`} target="_blank" rel="noreferrer">{photographer} / Unsplash ↗</a></li>)}</ul><a className="text-link" href="https://unsplash.com/license" target="_blank" rel="noreferrer">Ảnh được chia sẻ theo giấy phép Unsplash <ArrowUpRight size={14} /></a></div></dialog>
  </>;
}
