import { useState } from "react";
import {
  ArrowRight, Calendar, ChevronRight, Disc3, Headphones, Menu, Mic2,
  Music2, Play, Radio, Sparkles, Users, X
} from "lucide-react";

interface Props { onEnterHQ: () => void; }

const pages = ["Home", "Studio", "Artists", "Services", "Culture"];

const content: Record<string, {
  eyebrow: string; title: string; accent: string; copy: string;
  cards: Array<{ title: string; meta: string; icon: typeof Mic2 }>;
}> = {
  Studio: {
    eyebrow: "The rooms where records become real", title: "BUILT FOR THE", accent: "AFTER HOURS.",
    copy: "Purpose-built rooms, exact monitoring, and engineers who understand that the best takes rarely happen on schedule.",
    cards: [
      { title: "Studio A", meta: "Flagship control room · 32 channels", icon: Mic2 },
      { title: "Vocal Suite", meta: "Intimate booth · pristine signal chain", icon: Radio },
      { title: "Mix Room", meta: "Analog color · surgical translation", icon: Headphones },
    ],
  },
  Artists: {
    eyebrow: "The roster", title: "VOICES THAT", accent: "MOVE CULTURE.",
    copy: "Development without dilution. Strategy, production, and a team built around the artist—not the algorithm.",
    cards: [
      { title: "Artist Development", meta: "Identity · sound · live presence", icon: Users },
      { title: "Release Strategy", meta: "Campaigns built for momentum", icon: Sparkles },
      { title: "Rights & Royalties", meta: "Ownership protected from day one", icon: Disc3 },
    ],
  },
  Services: {
    eyebrow: "From first take to final campaign", title: "ONE HOUSE.", accent: "EVERY MOVE.",
    copy: "Recording, mixing, mastering, visual direction, rollout strategy, and management under one nocturnal roof.",
    cards: [
      { title: "Record & Produce", meta: "Sessions shaped around the artist", icon: Mic2 },
      { title: "Mix & Master", meta: "Depth, impact, and translation", icon: Headphones },
      { title: "Launch & Manage", meta: "Creative direction through release", icon: Calendar },
    ],
  },
  Culture: {
    eyebrow: "No Sleep is a state of mind", title: "BUILT WHILE THE", accent: "WORLD SLEEPS.",
    copy: "Independent spirit. Major-level execution. A creative headquarters for artists who refuse to make background noise.",
    cards: [
      { title: "Night Sessions", meta: "Live studio performances", icon: Play },
      { title: "No Sleep Radio", meta: "New voices and deep conversations", icon: Radio },
      { title: "The Journal", meta: "Process, people, and perspective", icon: Music2 },
    ],
  },
};

export default function CinematicLanding({ onEnterHQ }: Props) {
  const [activePage, setActivePage] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const navigate = (page: string) => {
    setActivePage(page); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="cinema-site">
      <header className="cinema-nav">
        <button className="cinema-brand" onClick={() => navigate("Home")}>
          <span className="cinema-monogram">NS</span>
          <span>NO SLEEP MGT</span><i />
        </button>
        <nav className={menuOpen ? "open" : ""}>
          {pages.slice(1).map(page => (
            <button key={page} className={activePage === page ? "active" : ""} onClick={() => navigate(page)}>{page}</button>
          ))}
        </nav>
        <button className="cinema-login" onClick={() => setLoginOpen(true)}>HQ LOGIN</button>
        <button className="cinema-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      {activePage === "Home" ? <Home onNavigate={navigate} onLogin={() => setLoginOpen(true)} /> : <Interior page={activePage} />}

      <footer className="cinema-footer">
        <div><span className="cinema-monogram">NS</span><b>NO SLEEP MGT</b></div>
        <p>Built while the world sleeps.</p>
        <span>PORTLAND · LOS ANGELES · EVERYWHERE</span>
      </footer>

      {loginOpen && (
        <div className="cinema-modal" onMouseDown={() => setLoginOpen(false)}>
          <section onMouseDown={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setLoginOpen(false)}><X /></button>
            <span className="section-kicker">Secured HQ access</span>
            <h2>ENTER THE<br/><em>NIGHT SHIFT.</em></h2>
            <p>HQOS is a private workspace for authorized No Sleep MGT personnel and clients.</p>
            <button className="gold-button" onClick={onEnterHQ}>REQUEST ACCESS <ArrowRight /></button>
          </section>
        </div>
      )}
    </div>
  );
}

function Home({ onNavigate, onLogin }: { onNavigate: (p: string) => void; onLogin: () => void }) {
  return <>
    <main className="cinema-hero">
      <div className="hero-copy">
        <span className="section-kicker">Recording studio & artist management</span>
        <h1>WHERE SOUND<br/>BECOMES <em>LEGACY.</em></h1>
        <p>No Sleep MGT is more than a studio. We build records, elevate careers, and shape culture that lasts.</p>
        <div className="hero-actions">
          <button className="gold-button" onClick={() => onNavigate("Studio")}>BOOK A SESSION <ArrowRight /></button>
          <button className="line-button" onClick={() => onNavigate("Studio")}>EXPLORE THE STUDIO <ChevronRight /></button>
        </div>
      </div>
      <button className="hero-login-orb" onClick={onLogin}><span><Play /></span>ENTER HQOS</button>
    </main>
    <section className="proof-strip">
      <div><Disc3/><strong>500+</strong><span>RECORDS RELEASED</span></div>
      <div><Users/><strong>35+</strong><span>COUNTRIES IMPACTED</span></div>
      <div><Sparkles/><strong>100M+</strong><span>GLOBAL STREAMS</span></div>
    </section>
    <section className="after-hours">
      <div className="section-heading"><span className="section-kicker">Our world</span><h2>BUILT FOR THE<br/>AFTER HOURS.</h2></div>
      <article className="feature-card studio"><span>01</span><div><b>STUDIO</b><h3>Rooms that disappear<br/>when the red light hits.</h3></div></article>
      <article className="feature-card artists"><span>02</span><div><b>ARTISTS</b><h3>Careers built with<br/>ownership intact.</h3></div></article>
    </section>
  </>;
}

function Interior({ page }: { page: string }) {
  const d = content[page];
  return <main className="cinema-interior">
    <section className="interior-hero">
      <span className="section-kicker">{d.eyebrow}</span>
      <h1>{d.title}<br/><em>{d.accent}</em></h1>
      <p>{d.copy}</p>
      <button className="gold-button">START A PROJECT <ArrowRight /></button>
    </section>
    <section className="interior-grid">
      {d.cards.map((card, i) => <article key={card.title}><span>0{i+1}</span><card.icon/><h3>{card.title}</h3><p>{card.meta}</p><button>EXPLORE <ArrowRight/></button></article>)}
    </section>
    <section className="manifesto"><span className="section-kicker">No shortcuts. No daylight required.</span><h2>YOUR NEXT MOVE<br/>STARTS <em>TONIGHT.</em></h2></section>
  </main>;
}
