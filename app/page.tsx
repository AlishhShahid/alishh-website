import Reveal from "@/components/Reveal";
import { WorkSection, BeforeAfter, Pricing, BriefForm, ChatButton } from "@/components/Features";

const IG = "https://www.instagram.com/alishhandco/";

const services = [
  {
    num: "01", icon: "▶",
    title: "AI Video Ads",
    text: "Cinematic product commercials and food promos made from your product photos — no shoot, no studio, just scroll-stopping short ads.",
    items: ["AI product video ads", "Restaurant & food promos", "AI UGC-style presenter videos", "Reels, TikTok & ad formats"],
  },
  {
    num: "02", icon: "◆",
    title: "Graphic Design",
    text: "Premium social creatives that make a small brand look established — carousels, covers and campaign visuals in one clear identity.",
    items: ["Social media posts & carousels", "Banners & covers", "Marketing creatives", "Brand identity direction"],
  },
  {
    num: "03", icon: "⬢",
    title: "Websites",
    text: "Modern, animated websites designed and built with AI-assisted development — fast, elegant, and made to turn visitors into enquiries.",
    items: ["Business & portfolio websites", "Landing pages", "Animated, premium UI", "Deployed on Vercel"],
  },
];

const steps = [
  { n: "1", t: "Brief", p: "You share your product photos, goal and one reference you like. We reply with a clear plan — no jargon." },
  { n: "2", t: "Storyboard", p: "Hook, scenes and on-screen text are agreed before anything is made. You approve the direction first." },
  { n: "3", t: "Create", p: "AI scenes, design and edit come together with captions synced to voice and your brand identity." },
  { n: "4", t: "Deliver", p: "Final files in the formats you need for Instagram, TikTok or ads — ready to post." },
];

const faqs = [
  {
    q: "Do I need a photoshoot for a video ad?",
    a: "No. Send 4–5 clear photos of your product or dish and we build the ad from those. That is the whole point of our AI video process.",
  },
  {
    q: "Is the work in your portfolio real client work?",
    a: "We label everything honestly. Pieces marked Concept are self-initiated demos showing exactly what we can make for you — we never present concept work as client work.",
  },
  {
    q: "Are AI UGC videos real customer reviews?",
    a: "No. AI UGC-style videos use an AI presenter to demonstrate your product. They are advertising content, never fake testimonials.",
  },
  {
    q: "How do we start?",
    a: "DM us “START” on Instagram with your product photo and what you want to promote. We will reply with a plan and next step.",
  },
];

function Kinetic({ text, em }: { text: string; em?: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span className="word" key={i}>
          <span style={{ animationDelay: `${i * 110}ms` }}>
            {em && w === em ? <em>{w}</em> : w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </>
  );
}

export default function Home() {
  return (
    <main>
      <nav>
        <a className="logo" href="#top">Alishh <b>&amp;</b> Co.</a>
        <div className="navlinks">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#brief">Start a project</a>
          <a href="#about">About</a>
          <a href={IG} target="_blank" rel="noreferrer">DM “START”</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="orb orb-a" aria-hidden="true" />
        <div className="orb orb-b" aria-hidden="true" />
        <div className="ring-deco ring-1" aria-hidden="true" />
        <div className="ring-deco ring-2" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="avail"><span className="avail-dot" aria-hidden="true" />Now booking new projects</p>
            <p className="eyebrow">Alishh &amp; Co. — Creative Digital Studio</p>
            <h1><Kinetic text="Business wahi. Pehchan nayi." em="Pehchan" /></h1>
            <p className="sub">
              AI Video Ads • Graphic Design • Websites — premium content for small businesses,
              restaurants and growing brands, made from the photos you already have.
            </p>
            <div className="cta-row">
              <a className="btn" href={IG} target="_blank" rel="noreferrer">DM “START” on Instagram ↗</a>
              <a className="btn ghost" href="#work">See the work</a>
            </div>
            <p className="scroll-hint" aria-hidden="true">Scroll ↓</p>
          </div>
          <div className="phones" aria-label="Alishh and Co. work previews">
            <div className="phones-glow" aria-hidden="true" />
            <figure className="phone phone-left">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/pizza.jpg" alt="Pizza Promo concept reel" />
              <span className="phone-notch" aria-hidden="true" />
              <span className="phone-play" aria-hidden="true">▶</span>
              <figcaption>Pizza Promo</figcaption>
            </figure>
            <figure className="phone phone-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/sirf-ek-photo.jpg" alt="Sirf Ek Photo Thi concept reel" />
              <span className="phone-notch" aria-hidden="true" />
              <span className="phone-play" aria-hidden="true">▶</span>
              <figcaption>Sirf Ek Photo Thi</figcaption>
            </figure>
            <figure className="phone phone-right">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/work/mascot.jpg" alt="Pareshani se Pehchan tak brand reel" />
              <span className="phone-notch" aria-hidden="true" />
              <span className="phone-play" aria-hidden="true">▶</span>
              <figcaption>Brand Reel</figcaption>
            </figure>
            <div className="chip chip-1" aria-hidden="true"><span className="ic">✦</span><div><b>AI Video Ads</b><span>Photo se cinematic ad</span></div></div>
            <div className="chip chip-2" aria-hidden="true"><span className="ic">◆</span><div><b>Graphic Design</b><span>Carousels &amp; brand creatives</span></div></div>
            <div className="chip chip-3" aria-hidden="true"><span className="ic">⬢</span><div><b>Websites</b><span>Animated, premium UI</span></div></div>
          </div>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <span key={k}>
              AI Video Ads<i>✦</i><b className="alt">Graphic Design</b><i>✦</i>Websites<i>✦</i><b className="alt">Food Promos</b><i>✦</i>
              Social Creatives<i>✦</i><b className="alt">Brand Identity</b><i>✦</i>
            </span>
          ))}
        </div>
      </div>

      <section id="services">
        <Reveal>
          <p className="kicker">What we do</p>
          <h2>Three crafts, <em>one identity</em> for your brand</h2>
        </Reveal>
        <div className="grid3">
          {services.map((s, i) => (
            <Reveal key={s.num} delay={i * 120}>
              <article className="card">
                <span className="ic" aria-hidden="true">{s.icon}</span><p className="num">{s.num}</p>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="work">
        <Reveal>
          <p className="kicker">Selected work</p>
          <h2>Proof, not <em>promises</em></h2>
          <p className="lead">
            Every piece is labelled for what it is. Concept work shows the exact quality and
            format your brand would receive.
          </p>
        </Reveal>
        <WorkSection />
      </section>

      <section id="transform">
        <Reveal>
          <p className="kicker">The transformation</p>
          <h2>Static post se <em>scroll-stopping ad</em></h2>
          <p className="lead">Drag the handle — this is the concept transformation we build from a single product photo.</p>
        </Reveal>
        <Reveal delay={120}><BeforeAfter /></Reveal>
      </section>

      <section id="process">
        <Reveal>
          <p className="kicker">How it works</p>
          <h2>From your photo to a <em>finished ad</em></h2>
        </Reveal>
        <div className="steps">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 120}>
              <div className="step">
                <p className="n">{s.n}</p>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <Reveal>
          <p className="kicker">About</p>
          <h2>Founded by <em>Alishba</em></h2>
          <p className="lead">
            Alishh &amp; Co. is a creative digital studio built by Alishba in Karachi, working
            with brands in Pakistan and abroad. Graphic design, AI video and website craft sit
            under one roof, so your ads, posts and website finally look like one brand.
            We are honest about being a growing studio — concept work is labelled, results are
            never invented, and every project starts with your approval.
          </p>
        </Reveal>
      </section>

      <section id="faq">
        <Reveal>
          <p className="kicker">Questions</p>
          <h2>Before you <em>ask</em></h2>
        </Reveal>
        <Reveal delay={100}>
          <div style={{ marginTop: 40 }}>
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="pricing">
        <Reveal>
          <p className="kicker">Pricing</p>
          <h2>Clear packages, <em>no surprises</em></h2>
          <p className="lead">AI video ad packages. Design and website projects are quoted after a short brief.</p>
        </Reveal>
        <Pricing />
      </section>

      <section id="brief">
        <Reveal>
          <p className="kicker">Start a project</p>
          <h2>Tell us about <em>your product</em></h2>
          <p className="lead">Fill this in 30 seconds — we copy your brief and open our Instagram DM, you just paste and send.</p>
        </Reveal>
        <Reveal delay={120}><BriefForm /></Reveal>
      </section>

      <section className="final">
        <Reveal><div className="banner">
          <p className="kicker">Start today</p>
          <h2>Your product photo is <em>enough</em></h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Send us one photo and DM “START” — we will show you what it can become.
          </p>
          <div className="cta-row">
            <a className="btn" href={IG} target="_blank" rel="noreferrer">DM “START” on Instagram ↗</a>
          </div>
        </div></Reveal>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Alishh &amp; Co. — Creative Digital Studio</span>
        <div className="links">
          <a href={IG} target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.threads.com/@alishhandco" target="_blank" rel="noreferrer">Threads</a>
          <a href="https://www.linkedin.com/company/alishhandco/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://contra.com/alishba_shahid_k9aj80bo/work" target="_blank" rel="noreferrer">Contra</a>
        </div>
      </footer>
      <ChatButton />
    </main>
  );
}
