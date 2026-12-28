"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";

const IG = "https://www.instagram.com/alishhandco/";

type Cat = "all" | "video" | "design" | "web";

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
  {
    img: "/logo.png", tag: "This Website", title: "Alishh & Co. Website",
    text: "You are looking at it — animated portfolio website with glass UI, floating phone mockups and gradient motion, built in Next.js and deployed on Vercel.",
    href: null, cat: "web",
  },
];

const tabs: { id: Cat; label: string }[] = [
  { id: "all", label: "All" },
  { id: "video", label: "Video Ads" },
  { id: "design", label: "Design" },
  { id: "web", label: "Websites" },
];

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
    name: "Starter", usd: 30, note: "One scroll-stopping ad to test the waters.",
    items: ["1 AI video ad, up to 15 seconds", "1 aspect ratio (9:16)", "Captions synced to voice", "2 revisions", "3-day delivery"],
    featured: false,
  },
  {
    name: "Brand", usd: 60, note: "Our most complete single-ad package.",
    items: ["1 AI video ad, up to 30 seconds", "2 aspect ratios (9:16 + 1:1 or 16:9)", "Captions synced to voice", "3 revisions", "4-day delivery"],
    featured: true,
  },
  {
    name: "Premium", usd: 120, note: "Two hooks, ready for ad testing.",
    items: ["2 AI video ads, up to 30 seconds each", "Different hook in each video", "3 aspect ratios per video", "4 revisions total", "5-day delivery"],
    featured: false,
  },
];

const PKR_RATE = 280; // approx. Rs per USD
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

  const format = (usd: number) =>
    currency === "USD" ? `$${usd}` : `Rs ${(usd * PKR_RATE).toLocaleString("en-PK")}`;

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
            ? "PKR prices are approximate (Rs 280 = $1). Final quote confirmed in DM."
            : "Prices in USD. Switch to PKR for approximate rupee prices."}
        </p>
      </div>
      <div className="grid3 pricing-grid">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 120}>
            <article className={p.featured ? "card plan featured" : "card plan"}>
              {p.featured && <span className="plan-badge">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price">
                <span key={currency} className="price-value">{format(p.usd)}</span>
                <span> / project{currency === "PKR" ? " · approx." : ""}</span>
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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const brief = [
      "START — New project brief",
      `Name: ${form.name || "-"}`,
      `Business: ${form.business || "-"}`,
      `Service: ${form.service}`,
      `Details: ${form.message || "-"}`,
    ].join("\n");
    let copied = false;
    try {
      await navigator.clipboard.writeText(brief);
      copied = true;
    } catch { /* clipboard may be blocked; note explains */ }
    setNote(
      copied
        ? "✓ Brief copied! Instagram is opening — paste it in our DM and hit send."
        : "Instagram is opening — send us “START” with your name, business and what you need."
    );
    window.open(IG, "_blank", "noopener,noreferrer");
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
      <button type="submit" className="btn brief-btn">Copy brief &amp; open Instagram DM ↗</button>
      {note && <p className="brief-note" role="status">{note}</p>}
      <p className="brief-small">No account needed here — your brief is copied, you paste it in our Instagram DM.</p>
    </form>
  );
}

export function ChatButton() {
  return (
    <a className="chat-fab" href={IG} target="_blank" rel="noreferrer" aria-label="Chat with Alishh and Co. on Instagram">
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
