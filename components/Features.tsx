"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

const IG = "https://www.instagram.com/alishhandco/";
const WA = "https://wa.me/923343876268";
const WA_CHAT = `${WA}?text=${encodeURIComponent("Assalam o Alaikum! START — mujhe apne business ke liye project discuss karna hai.")}`;

type Cat = "all" | "video" | "design";

type WorkItem = {
  img: string;
  tag: string;
  title: string;
  text: string;
  href: string | null;
  cat: Exclude<Cat, "all">;
  reel?: string;
};

const work: WorkItem[] = [
  {
    img: "/work/sirf-ek-photo.jpg", tag: "Concept Reel", title: "Sirf Ek Photo Thi",
    text: "One dull product photo transformed into a premium serum ad — concept demo of our photo-to-ad process.",
    href: "https://www.instagram.com/reel/Dhao2yMsJee/", cat: "video", reel: "Dhao2yMsJee",
  },
  {
    img: "/work/pizza.jpg", tag: "Concept Reel", title: "Pizza Promo",
    text: "Cinematic AI food promo built from a single dish photo. Practice piece, made to show the format.",
    href: "https://www.instagram.com/reel/DhQZM5yuPe_/", cat: "video", reel: "DhQZM5yuPe_",
  },
  {
    img: "/work/mascot.jpg", tag: "Brand Reel", title: "Pareshani se Pehchan tak",
    text: "Mascot brand-story reel for Alishh & Co. — character, captions and voice in sync.",
    href: "https://www.instagram.com/reel/DhdPsKGzGm4/", cat: "video", reel: "DhdPsKGzGm4",
  },
  {
    img: "/work/bia.jpg", tag: "AI UGC-Style", title: "BiaBracelets UGC",
    text: "AI presenter video for a handmade bracelet brand. AI presenter — not a real customer testimonial.",
    href: null, cat: "video",
  },
  {
    img: "/work/glow-studio.jpg", tag: "Concept Design", title: "Glow Studio Carousel",
    text: "Five-slide salon carousel for a fictional salon — services, prices and booking CTA, clearly labelled concept.",
    href: "https://www.instagram.com/p/DhYEiqhidtB/", cat: "design",
  },
  {
    img: "/work/day2.jpg", tag: "Design Series", title: "Achi Ad Ke Pehle 2 Seconds",
    text: "Educational carousel on ad hooks — product first, one benefit, one action.",
    href: "https://www.instagram.com/p/DhS1P-KDxeA/", cat: "design",
  },
];

const tabs: { id: Cat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "video", label: "Video Ads" },
  { id: "design", label: "Design" },
];


const heroPhones = [
  { img: "/work/pizza.jpg", alt: "Pizza Promo concept reel", label: "Pizza Promo", href: "https://www.instagram.com/reel/DhQZM5yuPe_/" },
  { img: "/work/sirf-ek-photo.jpg", alt: "Sirf Ek Photo Thi concept reel", label: "Sirf Ek Photo Thi", href: "https://www.instagram.com/reel/Dhao2yMsJee/" },
  { img: "/work/mascot.jpg", alt: "Pareshani se Pehchan tak brand reel", label: "Brand Reel", href: "https://www.instagram.com/reel/DhdPsKGzGm4/" },
];

export function HeroPhones() {
  const [active, setActive] = useState(1);
  const [dragX, setDragX] = useState(0);
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const dragged = useRef(false);
  const n = heroPhones.length;
  const go = (dir: number) => setActive((a) => (a + dir + n) % n);
  const offsetOf = (i: number) => ((i - active + 1 + n) % n) - 1;

  const onDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    dragged.current = false;
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!start.current || e.pointerId !== start.current.id) return;
    const dx = e.clientX - start.current.x;
    if (Math.abs(dx) > 8) dragged.current = true;
    setDragX(Math.max(-90, Math.min(90, dx * 0.55)));
  };
  const onUp = (e: React.PointerEvent) => {
    if (!start.current || e.pointerId !== start.current.id) return;
    const dx = e.clientX - start.current.x;
    start.current = null;
    setDragX(0);
    if (dx <= -42) go(1);
    else if (dx >= 42) go(-1);
    // keep dragged flag until click fires, then reset
    setTimeout(() => { dragged.current = false; }, 0);
  };
  const onPhoneClick = (i: number) => {
    if (dragged.current) return;
    if (i === active) window.open(heroPhones[i].href, "_blank", "noopener,noreferrer");
    else setActive(i);
  };

  return (
    <div
      className="phones"
      role="region"
      aria-roledescription="carousel"
      aria-label="Alishh and Co. work previews — swipe to browse"
      style={{ "--drag": `${dragX}px` } as React.CSSProperties}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      tabIndex={0}
    >
      <div className="phones-glow" aria-hidden="true" />
      {heroPhones.map((ph, i) => {
        const off = offsetOf(i);
        return (
          <figure
            key={ph.label}
            className={`phone${off === 0 ? " is-center" : " is-side"}`}
            data-pos={off}
            role="button"
            tabIndex={-1}
            aria-label={off === 0 ? `Watch ${ph.label} on Instagram` : `Bring ${ph.label} to front`}
            onClick={() => onPhoneClick(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={ph.img} alt={ph.alt} draggable={false} />
            <span className="phone-notch" aria-hidden="true" />
            <span className="phone-play" aria-hidden="true">▶</span>
            <figcaption>{ph.label}</figcaption>
          </figure>
        );
      })}
      <div className="chip chip-1" aria-hidden="true"><span className="ic">✦</span><div><b>AI Video Ads</b><span>Photo se cinematic ad</span></div></div>
      <div className="chip chip-2" aria-hidden="true"><span className="ic">◆</span><div><b>Graphic Design</b><span>Carousels &amp; brand creatives</span></div></div>
      <div className="chip chip-3" aria-hidden="true"><span className="ic">⬢</span><div><b>Websites</b><span>Animated, premium UI</span></div></div>
      <div className="phone-dots" role="tablist" aria-label="Choose preview">
        {heroPhones.map((ph, i) => (
          <button
            key={ph.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={ph.label}
            className={i === active ? "pdot on" : "pdot"}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
      <p className="swipe-hint" aria-hidden="true">← Swipe →</p>
    </div>
  );
}

export function WorkSection() {
  const [cat, setCat] = useState<Cat>("all");
  const [active, setActive] = useState<WorkItem | null>(null);
  const shown = work.filter((w) => cat === "all" || w.cat === cat);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <>
      <div className="filter-tabs" role="tablist" aria-label="Filter work">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={cat === t.id}
            className={cat === t.id ? "ftab on" : "ftab"}
            onClick={() => setCat(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="work-grid" key={cat}>
        {shown.map((w, i) => {
          const inner = (
            <>
              <div className="thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.img} alt={w.title} loading="lazy" />
                <span className="tag">{w.tag}</span>
                {w.reel && <span className="thumb-play" aria-hidden="true">▶</span>}
              </div>
              <div className="meta">
                <h3>{w.title}</h3>
                <p>{w.text}</p>
                {w.reel && <span className="view">▶ Watch the reel</span>}
                {!w.reel && w.href && <span className="view">View on Instagram →</span>}
              </div>
            </>
          );
          return (
            <Reveal key={w.title} delay={(i % 3) * 120}>
              {w.reel ? (
                <button type="button" className="work work-btn" onClick={() => setActive(w)} aria-label={`Watch ${w.title}`}>
                  {inner}
                </button>
              ) : w.href ? (
                <a className="work" href={w.href} target="_blank" rel="noreferrer">{inner}</a>
              ) : (
                <article className="work">{inner}</article>
              )}
            </Reveal>
          );
        })}
      </div>

      {active?.reel && (
        <div className="modal-back" onClick={() => setActive(null)} role="dialog" aria-modal="true" aria-label={active.title}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-x" onClick={() => setActive(null)} aria-label="Close">✕</button>
            <h3>{active.title}</h3>
            <p className="modal-tag">{active.tag}</p>
            <div className="modal-frame">
              <iframe
                src={`https://www.instagram.com/reel/${active.reel}/embed`}
                title={`${active.title} — Instagram reel`}
                loading="lazy"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
            <a className="btn" href={active.href ?? IG} target="_blank" rel="noreferrer">
              Open on Instagram ↗
            </a>
          </div>
        </div>
      )}
    </>
  );
}

export function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(96, Math.max(4, ((clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      className="ba"
      ref={ref}
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture?.(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => e.buttons === 1 && move(e.clientX)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="ba-after" src="/work/sirf-ek-photo.jpg" alt="After — premium AI video ad concept" draggable={false} />
      <div className="ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/work/glow-studio.jpg" alt="Before — static social post" draggable={false} />
      </div>
      <span className="ba-label ba-l">Before · Static post</span>
      <span className="ba-label ba-r">After · AI video ad</span>
      <div className="ba-handle" style={{ left: `${pos}%` }} aria-hidden="true"><span>⇔</span></div>
      <input
        className="ba-range"
        type="range"
        min={4}
        max={96}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
      />
    </div>
  );
}

const plans = [
  {
    name: "Starter", usd: 15, pkr: 1500, note: "One scroll-stopping ad to test the waters.",
    items: ["1 AI video ad, up to 15 seconds", "1 aspect ratio (9:16)", "Captions synced to voice", "2 revisions", "3-day delivery"],
    featured: false,
  },
  {
    name: "Brand", usd: 30, pkr: 3000, note: "Our most complete single-ad package.",
    items: ["1 AI video ad, up to 30 seconds", "2 aspect ratios (9:16 + 1:1 or 16:9)", "Captions synced to voice", "3 revisions", "4-day delivery"],
    featured: true,
  },
  {
    name: "Premium", usd: 60, pkr: 6000, note: "Two hooks, ready for ad testing.",
    items: ["2 AI video ads, up to 30 seconds each", "Different hook in each video", "3 aspect ratios per video", "4 revisions total", "5-day delivery"],
    featured: false,
  },
];

type Currency = "USD" | "PKR";

export function Pricing() {
  const [currency, setCurrency] = useState<Currency>("PKR");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("alishh-currency");
      if (saved === "USD" || saved === "PKR") setCurrency(saved);
    } catch { /* storage unavailable; default PKR */ }
  }, []);

  const choose = (c: Currency) => {
    setCurrency(c);
    try { window.localStorage.setItem("alishh-currency", c); } catch { /* ignore */ }
  };

  const format = (plan: (typeof plans)[number]) =>
    currency === "USD" ? `$${plan.usd}` : `Rs ${plan.pkr.toLocaleString("en-PK")}`;

  return (
    <>
      <div className="currency-row">
        <div className="currency-toggle" role="group" aria-label="Choose currency">
          <span className={currency === "PKR" ? "currency-pill right" : "currency-pill"} aria-hidden="true" />
          {(["USD", "PKR"] as Currency[]).map((c) => (
            <button
              key={c}
              type="button"
              className={currency === c ? "currency-btn active" : "currency-btn"}
              aria-pressed={currency === c}
              onClick={() => choose(c)}
            >
              {c === "USD" ? "$ USD" : "Rs PKR"}
            </button>
          ))}
        </div>
        <p className="currency-note" aria-live="polite">
          {currency === "PKR"
            ? "Pakistan pricing in PKR. Final quote confirmed in DM."
            : "International pricing in USD. Switch to PKR for Pakistan pricing."}
        </p>
      </div>
      <div className="grid3 pricing-grid">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <article className={p.featured ? "card plan featured" : "card plan"}>
              {p.featured && <span className="plan-badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price">
                <span key={currency} className="price-value">{format(p)}</span>
                <span> / project</span>
              </p>
              <p>{p.note}</p>
              <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
              <a className="btn plan-btn" href={IG} target="_blank" rel="noreferrer">DM “START” ↗</a>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}

export function BriefForm() {
  const [note, setNote] = useState("");
  const [form, setForm] = useState({ name: "", business: "", service: "AI Video Ad", message: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const brief = [
      "Assalam o Alaikum! START — New project brief",
      `Name: ${form.name || "-"}`,
      `Business: ${form.business || "-"}`,
      `Service: ${form.service}`,
      `Details: ${form.message || "-"}`,
    ].join("\n");
    setNote("✓ WhatsApp is opening with your brief ready — just hit send.");
    window.open(`${WA}?text=${encodeURIComponent(brief)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="brief" onSubmit={submit}>
      <div className="brief-row">
        <label>
          Your name
          <input value={form.name} onChange={set("name")} placeholder="e.g. Ahmed" autoComplete="name" />
        </label>
        <label>
          Business / brand
          <input value={form.business} onChange={set("business")} placeholder="e.g. Ahmed Burgers, Karachi" />
        </label>
      </div>
      <label>
        What do you need?
        <select value={form.service} onChange={set("service")}>
          <option>AI Video Ad</option>
          <option>Graphic Design</option>
          <option>Website</option>
          <option>Full package — video + design + website</option>
        </select>
      </label>
      <label>
        Tell us about your product
        <textarea
          value={form.message}
          onChange={set("message")}
          rows={4}
          placeholder="e.g. Skincare serum, want a 15-second ad from our product photo for Instagram…"
        />
      </label>
      <button type="submit" className="btn brief-btn">Send brief on WhatsApp ↗</button>
      {note && <p className="brief-note" role="status">{note}</p>}
      <p className="brief-small">Your brief opens ready-made in WhatsApp — just press send.</p>
    </form>
  );
}

export function ChatButton() {
  return (
    <a className="chat-fab" href={WA_CHAT} target="_blank" rel="noreferrer" aria-label="Chat with Alishh and Co. on WhatsApp">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
        <path
          d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5Z"
          fill="currentColor"
        />
        <circle cx="8.2" cy="11.5" r="1.3" fill="#2a0a3a" />
        <circle cx="12" cy="11.5" r="1.3" fill="#2a0a3a" />
        <circle cx="15.8" cy="11.5" r="1.3" fill="#2a0a3a" />
      </svg>
      <span className="chat-label">Chat with us</span>
    </a>
  );
}
