import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["About", "Skills", "Projects", "Contact"];

const SKILLS = [
  { category: "Languages", items: ["Python", "SQL"] },
  { category: "Analytics & BI", items: ["Power BI", "Tableau", "Excel"] },
  { category: "Libraries", items: ["Pandas", "NumPy", "Matplotlib", "Seaborn"] },
  { category: "AI & ML", items: ["Agentic AI", "RAG", "LLM Pipelines"] },
  { category: "Cloud", items: ["Microsoft Azure"] },
];

const PROJECTS = [
  {
    emoji: "🍽️",
    title: "RecipeLens",
    desc: "Computer vision app that identifies ingredients from images and generates recipes in real time.",
    tags: ["Python", "Computer Vision", "AI"],
    color: "#1a73e8",
    github: "https://github.com/zayedpa",
  },
  {
    emoji: "📉",
    title: "Customer Churn Analysis",
    desc: "ML pipeline to predict and explain customer churn using behavioral and transactional data.",
    tags: ["Python", "Pandas", "Seaborn", "ML"],
    color: "#0f9d58",
    github: "https://github.com/zayedpa",
  },
  {
    emoji: "💰",
    title: "Finance App",
    desc: "Personal finance tracker with visual spending breakdowns, budget alerts, and trend analysis.",
    tags: ["Python", "SQL", "Power BI"],
    color: "#f4b400",
    github: "https://github.com/zayedpa",
  },
  {
    emoji: "🤖",
    title: "RAG Chatbot App",
    desc: "Retrieval-Augmented Generation chatbot that answers questions from custom document collections.",
    tags: ["Python", "LLM", "RAG", "Azure"],
    color: "#9c27b0",
    github: "https://github.com/zayedpa",
  },
];

const SOCIALS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/in/zayedpa", icon: "in" },
  { label: "GitHub", url: "https://github.com/zayedpa", icon: "gh" },
  { label: "Kaggle", url: "https://www.kaggle.com/mohammedzayedpa", icon: "kg" },
  { label: "LeetCode", url: "https://leetcode.com/u/zayedpa", icon: "lc" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Section({ id, children, style }) {
  const [ref, visible] = useInView();
  return (
    <section
      id={id}
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("About");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("mohdzayedpa@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  useEffect(() => {
    const handler = () => {
      const sections = NAV_LINKS.map((n) => document.getElementById(n.toLowerCase()));
      const scrollY = window.scrollY + 120;
      sections.forEach((s) => {
        if (s && s.offsetTop <= scrollY && s.offsetTop + s.offsetHeight > scrollY) {
          setActive(s.id.charAt(0).toUpperCase() + s.id.slice(1));
        }
      });
    };
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: "#0a0a0f", color: "#e8e8f0", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #2a2a3a; border-radius: 2px; }
        a { text-decoration: none; color: inherit; }
        .nav-link { cursor: pointer; font-size: 14px; font-weight: 500; padding: 6px 14px; border-radius: 20px; transition: all 0.2s; color: #888; }
        .nav-link:hover { color: #e8e8f0; }
        .nav-link.active { color: #fff; background: #1e1e2e; }
        .skill-tag { display: inline-block; padding: 5px 12px; background: #13131e; border: 1px solid #2a2a3a; border-radius: 20px; font-size: 13px; font-weight: 500; color: #aaa; margin: 4px; transition: all 0.2s; }
        .skill-tag:hover { border-color: #4f8cff; color: #4f8cff; }
        .project-card { background: #0f0f1a; border: 1px solid #1e1e2e; border-radius: 16px; padding: 28px; transition: all 0.25s; cursor: default; }
        .project-card:hover { border-color: #2a2a4a; transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.4); }
        .btn { display: inline-flex; align-items: center; gap: 8px; padding: 11px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; border: none; transition: all 0.2s; font-family: inherit; }
        .btn-primary { background: #4f8cff; color: #fff; }
        .btn-primary:hover { background: #6fa0ff; }
        .btn-ghost { background: transparent; color: #aaa; border: 1px solid #2a2a3a; }
        .btn-ghost:hover { color: #fff; border-color: #4a4a6a; }
        .social-btn { display: flex; align-items: center; gap: 10px; padding: 12px 20px; background: #0f0f1a; border: 1px solid #1e1e2e; border-radius: 10px; font-size: 14px; font-weight: 500; color: #aaa; cursor: pointer; transition: all 0.2s; text-decoration: none; }
        .social-btn:hover { color: #fff; border-color: #4f8cff; background: #12122a; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; letter-spacing: 0.4px; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        .cursor { display: inline-block; animation: blink 1s infinite; margin-left: 1px; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,10,15,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1a1a2a", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "60px" }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "18px", color: "#fff", letterSpacing: "-0.5px" }}>MZ<span style={{ color: "#4f8cff" }}>.</span></span>
        <div style={{ display: "flex", gap: "4px" }}>
          {NAV_LINKS.map((n) => (
            <span key={n} className={`nav-link${active === n ? " active" : ""}`} onClick={() => scrollTo(n)}>{n}</span>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="about" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 24px 60px", maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ animation: "fadeUp 0.8s ease both" }}>
          <p style={{ fontSize: "14px", fontWeight: 600, color: "#4f8cff", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px" }}>Available for hire · Dubai 🇦🇪</p>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(42px, 7vw, 72px)", lineHeight: 1.05, letterSpacing: "-2px", color: "#fff", marginBottom: "24px" }}>
            Mohammad<br />
            <span style={{ color: "#4f8cff" }}>Zayed</span>
            <span className="cursor" style={{ color: "#4f8cff" }}>_</span>
          </h1>
          <p style={{ fontSize: "18px", color: "#888", lineHeight: 1.7, maxWidth: "560px", marginBottom: "16px" }}>
            CS Engineer · Data Analyst · AIML Explorer
          </p>
          <p style={{ fontSize: "16px", color: "#666", lineHeight: 1.8, maxWidth: "560px", marginBottom: "40px" }}>
            CS Engineer from Visvesvaraya Technological University. I build data pipelines, dashboards, and intelligent apps that turn raw, messy data into decisions that actually matter. Currently sharpening skills at the intersection of <span style={{ color: "#e8e8f0" }}>Data Analytics</span>, <span style={{ color: "#e8e8f0" }}>Data Science</span>, and <span style={{ color: "#e8e8f0" }}>Agentic AI</span>.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <button className="btn btn-primary" onClick={() => scrollTo("Projects")}>View Projects →</button>
            <button className="btn btn-ghost" onClick={() => scrollTo("Contact")}>Get in Touch</button>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <Section id="skills" style={{ padding: "80px 24px", maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ fontSize: "12px", fontWeight: 700, color: "#4f8cff", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "12px" }}>What I work with</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "36px", color: "#fff", marginBottom: "48px", letterSpacing: "-1px" }}>Tech Stack</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "20px" }}>
          {SKILLS.map((s) => (
            <div key={s.category} style={{ background: "#0f0f1a", border: "1px solid #1e1e2e", borderRadius: "14px", padding: "20px" }}>
              <p style={{ fontSize: "11px", fontWeight: 700, color: "#4f8cff", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "14px" }}>{s.category}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {s.items.map((item) => (
                  <span key={item} className="skill-tag">{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* PROJECTS */}
      <Section id="projects" style={{ padding: "80px 24px", maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ fontSize: "12px", fontWeight: 700, color: "#4f8cff", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "12px" }}>What I've built</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "36px", color: "#fff", marginBottom: "48px", letterSpacing: "-1px" }}>Featured Projects</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "20px" }}>
          {PROJECTS.map((p) => (
            <div key={p.title} className="project-card">
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "16px" }}>
                <span style={{ fontSize: "32px" }}>{p.emoji}</span>
                <a href={p.github} target="_blank" rel="noreferrer" style={{ fontSize: "12px", fontWeight: 600, color: "#555", border: "1px solid #2a2a3a", borderRadius: "6px", padding: "4px 10px", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.color = "#fff"; e.target.style.borderColor = "#4f8cff"; }}
                  onMouseLeave={e => { e.target.style.color = "#555"; e.target.style.borderColor = "#2a2a3a"; }}>
                  GitHub ↗
                </a>
              </div>
              <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "20px", color: "#fff", marginBottom: "10px" }}>{p.title}</h3>
              <p style={{ fontSize: "14px", color: "#777", lineHeight: 1.7, marginBottom: "20px" }}>{p.desc}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {p.tags.map((t) => (
                  <span key={t} className="tag" style={{ background: p.color + "18", color: p.color, border: `1px solid ${p.color}30` }}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" style={{ padding: "80px 24px 120px", maxWidth: "900px", margin: "0 auto" }}>
        <p style={{ fontSize: "12px", fontWeight: 700, color: "#4f8cff", letterSpacing: "2.5px", textTransform: "uppercase", marginBottom: "12px" }}>Let's talk</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "36px", color: "#fff", marginBottom: "16px", letterSpacing: "-1px" }}>Get in Touch</h2>
        <p style={{ fontSize: "16px", color: "#666", maxWidth: "480px", lineHeight: 1.7, marginBottom: "40px" }}>
          Open to full-time roles and freelance opportunities in Data Analytics & AIML. Based in Dubai — remote-friendly.
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "40px", flexWrap: "wrap" }}>
          <div style={{ background: "#0f0f1a", border: "1px solid #1e1e2e", borderRadius: "10px", padding: "14px 20px", fontSize: "15px", color: "#aaa", fontFamily: "monospace" }}>
            mohdzayedpa@gmail.com
          </div>
          <button className="btn btn-primary" onClick={copyEmail}>
            {copied ? "✓ Copied!" : "Copy Email"}
          </button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "12px" }}>
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="social-btn">
              <span style={{ fontWeight: 700, fontSize: "12px", background: "#1e1e2e", padding: "4px 8px", borderRadius: "6px", color: "#4f8cff" }}>{s.icon}</span>
              {s.label}
            </a>
          ))}
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid #1a1a2a", padding: "24px", textAlign: "center", color: "#444", fontSize: "13px" }}>
        Built by Mohammad Zayed · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
