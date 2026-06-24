import { useEffect, useState } from "react";
import { useLocation } from "wouter";

const FEATURES = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a9 9 0 0 1 9 9c0 3.18-1.65 5.98-4.13 7.6L12 22l-4.87-3.4A9 9 0 0 1 12 2z"/>
        <path d="M12 8v4M12 16h.01"/>
      </svg>
    ),
    title: "Role-aware risk scoring",
    desc: "Risk is evaluated based on your profession. A lawyer and an influencer face completely different standards.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: "AI reputation analysis",
    desc: "Every post and comment is analyzed by GPT-4o for career-damaging language, context, and professional risk.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    title: "Recruiter perspective",
    desc: "See exactly what employers find during background checks before they do.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
      </svg>
    ),
    title: "Rewrite suggestions",
    desc: "For borderline content, get AI-generated safer alternatives you can use immediately.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    title: "Historical scanning",
    desc: "Scans your complete history — not just recent posts. Old content can resurface anytime.",
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
        <polyline points="17 6 23 6 23 12"/>
      </svg>
    ),
    title: "Reputation score",
    desc: "A single score from 0–100 that tracks your professional digital footprint over time.",
  },
];

export default function LandingPage() {
  const [, setLocation] = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div style={{ backgroundColor: "#09090B", color: "#FAFAFA", minHeight: "100vh" }}>

      {/* Navbar */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: "48px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 32px",
          backgroundColor: scrolled ? "rgba(9,9,11,0.85)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          borderBottom: "1px solid #1C1C1F",
          transition: "background-color 0.2s",
        }}
        data-testid="navbar"
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1px" }}>
          <span style={{ fontSize: "14px", fontWeight: 500, color: "#FAFAFA" }}>CleanSlate</span>
          <span style={{ fontSize: "14px", fontWeight: 500, color: "#6366F1" }}>AI</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
          {["Features", "How it works", "Pricing"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
              style={{ fontSize: "13px", color: "#71717A", textDecoration: "none" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FAFAFA")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#71717A")}
            >
              {link}
            </a>
          ))}
        </div>

        <button
          onClick={() => setLocation("/onboarding")}
          data-testid="btn-get-started-nav"
          style={{
            fontSize: "13px",
            height: "30px",
            padding: "0 12px",
            border: "1px solid #27272A",
            backgroundColor: "#111113",
            color: "#FAFAFA",
            borderRadius: "6px",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#1C1C1F")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#111113")}
        >
          Get started →
        </button>
      </nav>

      {/* Hero */}
      <section
        style={{
          maxWidth: "640px",
          margin: "0 auto",
          paddingTop: "140px",
          paddingBottom: "80px",
          paddingLeft: "24px",
          paddingRight: "24px",
          textAlign: "center",
        }}
      >
        {/* Eyebrow badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid #27272A",
            backgroundColor: "#111113",
            borderRadius: "4px",
            padding: "4px 12px",
            marginBottom: "32px",
          }}
        >
          <span
            className="cs-pulse"
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "#22C55E",
              display: "inline-block",
              flexShrink: 0,
            }}
          />
          <span style={{ fontSize: "12px", color: "#71717A" }}>AI-powered reputation analysis</span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 400,
            lineHeight: 1.1,
            color: "#FAFAFA",
            margin: "0 0 24px",
            letterSpacing: "-0.02em",
          }}
        >
          Your{" "}
          <span style={{ color: "#71717A" }}>past posts</span>{" "}
          shouldn't define your future
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontSize: "16px",
            color: "#71717A",
            fontWeight: 400,
            lineHeight: 1.7,
            maxWidth: "480px",
            margin: "0 auto 32px",
          }}
        >
          CleanSlate scans your Reddit history with AI and surfaces content that could
          damage your reputation — before anyone else does.
        </p>

        {/* CTA buttons */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
          <button
            onClick={() => setLocation("/onboarding")}
            data-testid="btn-cta-hero"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#6366F1",
              color: "#FFFFFF",
              fontSize: "14px",
              height: "36px",
              padding: "0 16px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#4F46E5")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#6366F1")}
          >
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" style={{ flexShrink: 0 }}>
              <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.2" />
              <path d="M10 0C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0zm5.18 8.56l-1.06 1.06a4 4 0 1 0 1.06 2.88h2a6 6 0 1 1-2-4.94z" />
            </svg>
            Scan my Reddit
          </button>

          <button
            onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
            data-testid="btn-how-it-works"
            style={{
              display: "inline-flex",
              alignItems: "center",
              backgroundColor: "transparent",
              border: "1px solid #27272A",
              color: "#71717A",
              fontSize: "14px",
              height: "36px",
              padding: "0 16px",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "#111113";
              e.currentTarget.style.color = "#FAFAFA";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.color = "#71717A";
            }}
          >
            See how it works
          </button>
        </div>

        <p style={{ fontSize: "12px", color: "#3F3F46", marginTop: "16px" }}>
          No account needed · Connects via Reddit OAuth · Free to start
        </p>
      </section>

      {/* Social proof bar */}
      <div
        style={{
          borderTop: "1px solid #1C1C1F",
          borderBottom: "1px solid #1C1C1F",
          padding: "20px 0",
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0",
          }}
        >
          {[
            { num: "200K+", label: "Posts analyzed" },
            { num: "98%", label: "Accuracy rate" },
            { num: "< 3min", label: "Average scan time" },
          ].map(({ num, label }, i) => (
            <div
              key={num}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                flex: 1,
                borderRight: i < 2 ? "1px solid #1C1C1F" : "none",
              }}
            >
              <span style={{ fontSize: "20px", fontWeight: 500, color: "#FAFAFA" }}>{num}</span>
              <span style={{ fontSize: "12px", color: "#71717A", marginTop: "2px" }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section id="features" style={{ padding: "80px 32px", maxWidth: "960px", margin: "0 auto" }}>
        <p
          style={{
            fontSize: "12px",
            color: "#6366F1",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom: "16px",
            fontWeight: 500,
          }}
        >
          FEATURES
        </p>
        <h2
          style={{
            fontSize: "36px",
            fontWeight: 400,
            color: "#FAFAFA",
            lineHeight: 1.15,
            marginBottom: "64px",
            letterSpacing: "-0.01em",
          }}
        >
          Everything you need to protect your reputation
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "48px 40px",
          }}
        >
          {FEATURES.map(({ icon, title, desc }) => (
            <div
              key={title}
              data-testid={`feature-${title.toLowerCase().replace(/\s+/g, "-").substring(0, 20)}`}
              style={{ paddingLeft: "0" }}
            >
              <div style={{ color: "#6366F1", marginBottom: "16px" }}>{icon}</div>
              <div style={{ fontSize: "15px", fontWeight: 500, color: "#FAFAFA", marginBottom: "6px" }}>
                {title}
              </div>
              <div style={{ fontSize: "14px", color: "#71717A", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        style={{ backgroundColor: "#111113", borderTop: "1px solid #1C1C1F", borderBottom: "1px solid #1C1C1F" }}
      >
        <div style={{ maxWidth: "960px", margin: "0 auto", padding: "80px 32px" }}>
          <p
            style={{
              fontSize: "12px",
              color: "#6366F1",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom: "16px",
              fontWeight: 500,
            }}
          >
            HOW IT WORKS
          </p>
          <h2
            style={{
              fontSize: "36px",
              fontWeight: 400,
              color: "#FAFAFA",
              marginBottom: "64px",
              letterSpacing: "-0.01em",
            }}
          >
            Four steps to a cleaner profile
          </h2>

          <div style={{ position: "relative" }}>
            {/* Connecting line */}
            <div
              style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                right: "16px",
                height: "1px",
                borderTop: "1px dashed #27272A",
                zIndex: 0,
              }}
            />
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "24px",
                position: "relative",
                zIndex: 1,
              }}
            >
              {[
                { n: "1", title: "Connect Reddit", desc: "One click OAuth — no password stored" },
                { n: "2", title: "Set your role", desc: "Tell us your profession for accurate analysis" },
                { n: "3", title: "AI scans everything", desc: "GPT-4o reviews your complete history" },
                { n: "4", title: "Review and act", desc: "Delete, rewrite, or archive flagged content" },
              ].map(({ n, title, desc }) => (
                <div key={n} data-testid={`step-${n}`}>
                  <div
                    style={{
                      width: "32px",
                      height: "32px",
                      backgroundColor: "#09090B",
                      border: "1px solid #27272A",
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "13px",
                      color: "#3F3F46",
                      marginBottom: "20px",
                    }}
                  >
                    {n}
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: 500, color: "#FAFAFA", marginBottom: "8px" }}>
                    {title}
                  </div>
                  <div style={{ fontSize: "13px", color: "#71717A", lineHeight: 1.6 }}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #1C1C1F", padding: "32px" }}>
        <div
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1px" }}>
              <span style={{ fontSize: "13px", fontWeight: 500, color: "#FAFAFA" }}>CleanSlate</span>
              <span style={{ fontSize: "13px", fontWeight: 500, color: "#6366F1" }}>AI</span>
            </div>
            <div style={{ display: "flex", gap: "24px" }}>
              {["Features", "Privacy", "Terms", "Contact"].map((l) => (
                <a key={l} href="#" style={{ fontSize: "12px", color: "#71717A", textDecoration: "none" }}>
                  {l}
                </a>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "12px", color: "#71717A" }}>© 2024 CleanSlate AI</span>
            <span style={{ fontSize: "12px", color: "#71717A" }}>Privacy · Terms</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
