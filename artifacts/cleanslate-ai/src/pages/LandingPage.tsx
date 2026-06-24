import { motion } from "framer-motion";
import { Shield, Target, Zap, ArrowRight, Star, Users, BarChart3, ChevronRight } from "lucide-react";
import { useLocation } from "wouter";

const floatingPosts = [
  { score: 91, risk: "red", sub: "r/politics", text: "These politicians are all corrupt..." },
  { score: 84, risk: "red", sub: "r/tifu", text: "TIFU by getting blackout drunk at..." },
  { score: 54, risk: "yellow", sub: "r/confession", text: "I've been faking being productive..." },
  { score: 12, risk: "green", sub: "r/programming", text: "Finally got my first PR merged!" },
];

export default function LandingPage() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2" data-testid="logo">
            <span className="text-lg font-bold text-foreground">CleanSlate</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
            <span className="text-lg font-bold text-primary">AI</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
            <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
          </div>
          <button
            onClick={() => setLocation("/onboarding")}
            data-testid="btn-get-started-nav"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

        {/* Floating cards */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {floatingPosts.map((post, i) => (
            <motion.div
              key={i}
              className="absolute bg-card border border-border rounded-xl p-3 w-52 shadow-xl shadow-black/30"
              style={{
                left: `${[8, 72, 5, 78][i]}%`,
                top: `${[20, 15, 65, 60][i]}%`,
              }}
              animate={{
                y: [0, -12, 0],
                rotate: [0, i % 2 === 0 ? 1 : -1, 0],
              }}
              transition={{
                duration: 4 + i * 0.7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">{post.sub}</span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                    post.risk === "red"
                      ? "bg-destructive/20 text-destructive"
                      : post.risk === "yellow"
                      ? "bg-yellow-500/20 text-yellow-500"
                      : "bg-emerald-500/20 text-emerald-500"
                  }`}
                >
                  {post.score}
                </span>
              </div>
              <p className="text-xs text-foreground/70 line-clamp-2">{post.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 text-xs text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-1.5 mb-6">
              <Star size={12} className="fill-primary" />
              <span>Trusted by 50,000+ professionals</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-extrabold text-foreground leading-tight mb-6 tracking-tight">
              Your Past Posts{" "}
              <span className="text-primary">Shouldn't Cost</span>{" "}
              You Your Future
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              CleanSlate AI scans your Reddit history using AI and flags content that could damage your
              career — before recruiters find it.
            </p>

            <div className="flex flex-col items-center gap-4">
              <button
                onClick={() => setLocation("/onboarding")}
                data-testid="btn-cta-hero"
                className="group bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-base px-8 py-4 rounded-xl transition-all duration-200 flex items-center gap-3 shadow-lg shadow-primary/25"
              >
                <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10 0C4.477 0 0 4.477 0 10s4.477 10 10 10 10-4.477 10-10S15.523 0 10 0zm4.95 7.05l-1.414 1.414A4.5 4.5 0 1 0 14.5 10h2a6.5 6.5 0 1 1-1.55-4.95z" />
                </svg>
                Connect Reddit &amp; Scan Free
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <p className="text-xs text-muted-foreground">
                No password needed. Connects via Reddit OAuth.
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex items-center justify-center gap-8 mt-14 flex-wrap">
              {[
                { icon: BarChart3, label: "200K+ Posts Analyzed" },
                { icon: Users, label: "50K+ Users" },
                { icon: Star, label: "4.9 Rating" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon size={15} className="text-primary" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Protect your reputation with AI precision
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Built specifically for professionals navigating the modern job market.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Shield,
              title: "AI Risk Detection",
              desc: "GPT-4o analyzes every post for career-damaging content tailored to your profession",
            },
            {
              icon: Target,
              title: "Role-Aware Scoring",
              desc: "Risk is judged based on YOUR job — a lawyer and an influencer face different standards",
            },
            {
              icon: Zap,
              title: "Instant Cleanup Plan",
              desc: "Get delete, hide, or rewrite suggestions for every flagged post",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-colors"
              data-testid={`feature-card-${i}`}
            >
              <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center mb-4">
                <Icon size={20} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-card/40 border-y border-border py-24">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-foreground mb-4">How It Works</h2>
            <p className="text-muted-foreground">Four simple steps to a cleaner digital presence.</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: "01", title: "Connect Reddit", desc: "One click OAuth — no password stored" },
              { num: "02", title: "Set Your Role", desc: "Tell us your profession for tailored scoring" },
              { num: "03", title: "AI Scans History", desc: "GPT-4o analyzes every post and comment" },
              { num: "04", title: "Take Action", desc: "Review flags and delete, rewrite, or keep" },
            ].map(({ num, title, desc }, i) => (
              <motion.div
                key={num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
                data-testid={`step-${num}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                  <span className="text-sm font-bold text-primary">{num}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2 text-sm">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to protect your reputation?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join 50,000+ professionals who scan before recruiters do.
          </p>
          <button
            onClick={() => setLocation("/onboarding")}
            data-testid="btn-cta-bottom"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3.5 rounded-xl transition-colors inline-flex items-center gap-2"
          >
            Start Free Scan
            <ChevronRight size={16} />
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-foreground">CleanSlate</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
              <span className="font-bold text-primary">AI</span>
            </div>
            <p className="text-xs text-muted-foreground">Protect your reputation before it's too late</p>
          </div>
          <div className="flex gap-6 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          <p className="text-xs text-muted-foreground">© 2024 CleanSlate AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
