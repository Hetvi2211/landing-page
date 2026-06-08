import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";

const NAV_LINKS = ["Product", "Features", "Pricing", "About"];

const FEATURES = [
  { icon: "⚡", gradient: "from-amber-400 to-orange-500", glow: "rgba(251,146,60,0.25)", label: "Blazing Fast", desc: "Sub-millisecond response times on a globally distributed edge network with 99.99% uptime SLA." },
  { icon: "🔒", gradient: "from-emerald-400 to-teal-500", glow: "rgba(52,211,153,0.25)", label: "Zero-Trust Security", desc: "End-to-end encryption, hardware security keys, SOC2 Type II certified and GDPR compliant." },
  { icon: "🔗", gradient: "from-blue-400 to-indigo-500", glow: "rgba(96,165,250,0.25)", label: "300+ Integrations", desc: "Native connectors for every tool your team uses, plus a fully documented REST & GraphQL API." },
  { icon: "📊", gradient: "from-violet-400 to-purple-600", glow: "rgba(167,139,250,0.25)", label: "Live Analytics", desc: "Real-time dashboards with custom KPIs, anomaly detection, and smart automated reports." },
  { icon: "👥", gradient: "from-pink-400 to-rose-500", glow: "rgba(244,114,182,0.25)", label: "Team Collaboration", desc: "Shared workspaces, granular permissions, audit logs, and SSO for enterprises of any scale." },
  { icon: "✨", gradient: "from-cyan-400 to-sky-500", glow: "rgba(34,211,238,0.25)", label: "AI-Powered", desc: "Intelligent automation, smart suggestions, and predictive workflows that adapt to your team." },
];

const STATS = [
  { value: "40M+", label: "Active Users" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "300+", label: "Integrations" },
  { value: "<1ms", label: "Latency" },
];

const LOGOS = ["Stripe", "Notion", "Linear", "Vercel", "Figma", "Slack"];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.65, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.09 } } };

function GradientButton({ children, size = "md", variant = "primary", onClick, className = "" }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const sizes = { sm: "px-4 py-2 text-sm", md: "px-5 py-2.5 text-sm", lg: "px-8 py-4 text-base" };

  if (variant === "ghost") {
    return (
      <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={onClick}
        className={`flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors font-medium ${sizes[size]} ${className}`}
        style={{ fontFamily: "'DM Sans', sans-serif" }}>
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}
      onTapStart={() => setPressed(true)} onTap={() => setPressed(false)} onTapCancel={() => setPressed(false)}
      whileTap={{ scale: 0.96 }} onClick={onClick}
      className={`relative inline-flex items-center justify-center rounded-xl font-semibold text-white overflow-hidden ${sizes[size]} ${className}`}
      style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <span className="absolute inset-0" style={{ background: "linear-gradient(135deg, #6ee7f7 0%, #6366f1 50%, #a855f7 100%)" }} />
      <motion.span className="absolute inset-0" animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.3 }}
        style={{ background: "linear-gradient(135deg, #38bdf8 0%, #4f46e5 50%, #9333ea 100%)" }} />
      <motion.span className="absolute inset-0" initial={{ x: "-100%", skewX: "-15deg" }}
        animate={hovered ? { x: "200%" } : { x: "-100%" }} transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)", width: "60%" }} />
      <motion.span className="absolute inset-0" animate={{ opacity: pressed ? 0.2 : 0 }} style={{ background: "#000" }} />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <motion.svg animate={{ x: hovered ? 3 : 0 }} transition={{ duration: 0.2 }} className="w-4 h-4"
          fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </motion.svg>
      </span>
    </motion.button>
  );
}

function GlassCard({ children, className = "", style = {}, glow }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -4, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
      className={`relative rounded-2xl overflow-hidden ${className}`}
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)", ...style }}>
      <motion.div className="absolute inset-0 pointer-events-none rounded-2xl" animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.4 }}
        style={{ boxShadow: glow ? `inset 0 0 60px ${glow}, 0 0 40px ${glow}` : "none" }} />
      <motion.div className="absolute top-0 left-0 right-0 h-px" animate={{ opacity: hovered ? 1 : 0.3 }}
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)" }} />
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{ background: scrolled ? "rgba(5,5,14,0.75)" : "transparent", backdropFilter: scrolled ? "blur(24px)" : "none", WebkitBackdropFilter: scrolled ? "blur(24px)" : "none", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2.5">
          <motion.span whileHover={{ rotate: 180 }} transition={{ duration: 0.4 }}
            className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm text-white"
            style={{ background: "linear-gradient(135deg,#6ee7f7,#a855f7)" }}>N</motion.span>
          <span className="text-white font-bold text-lg tracking-tight" style={{ fontFamily: "'Syne', sans-serif" }}>Nexus</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l, i) => (
            <motion.a key={l} href="#" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
              className="text-sm text-zinc-400 hover:text-white transition-colors tracking-wide relative group"
              style={{ fontFamily: "'DM Sans', sans-serif" }}>
              {l}
              <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-cyan-400 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
            </motion.a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <motion.a href="#" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-sm text-zinc-400 hover:text-white transition-colors px-3 py-2" style={{ fontFamily: "'DM Sans', sans-serif" }}>Sign in</motion.a>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}>
            <GradientButton size="sm">Get Started</GradientButton>
          </motion.div>
        </div>
        <motion.button whileTap={{ scale: 0.9 }} onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-zinc-400 hover:text-white p-1">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {mobileOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </motion.button>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden"
            style={{ background: "rgba(5,5,14,0.97)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div className="px-6 py-5 flex flex-col gap-4">
              {NAV_LINKS.map((l) => (
                <a key={l} href="#" className="text-zinc-300 hover:text-white py-1 text-base transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>{l}</a>
              ))}
              <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
                <a href="#" className="text-zinc-400 text-sm" style={{ fontFamily: "'DM Sans', sans-serif" }}>Sign in</a>
                <GradientButton size="md">Get Started Free</GradientButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-24 pb-20">
      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
        <motion.div animate={{ scale: [1, 1.08, 1], opacity: [0.22, 0.3, 0.22] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-5%] left-[15%] w-[700px] h-[700px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(99,102,241,0.4), transparent 65%)", filter: "blur(80px)" }} />
        <motion.div animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.26, 0.18] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[5%] right-[5%] w-[500px] h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(168,85,247,0.35), transparent 65%)", filter: "blur(90px)" }} />
        <motion.div animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          className="absolute top-[40%] right-[20%] w-[300px] h-[300px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2), transparent 65%)", filter: "blur(70px)" }} />
      </motion.div>

      <motion.div style={{ opacity }} className="relative flex flex-col items-center text-center max-w-5xl mx-auto">
        <motion.div variants={fadeUp} custom={0} initial="hidden" animate="visible" className="mb-8">
          <GlassCard className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full">
            <motion.span animate={{ scale: [1, 1.4, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-xs font-medium text-zinc-300 tracking-wide" style={{ fontFamily: "'DM Sans', sans-serif" }}>v3.0 live — AI-powered automation is here</span>
            <span className="text-xs text-zinc-500">→</span>
          </GlassCard>
        </motion.div>

        <motion.h1 variants={stagger} initial="hidden" animate="visible"
          className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[1.02] tracking-tight mb-6"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          <motion.span variants={fadeUp} custom={1} className="block text-white">Build products</motion.span>
          <motion.span variants={fadeUp} custom={2} className="block"
            style={{ background: "linear-gradient(90deg, #6ee7f7 0%, #818cf8 40%, #c084fc 70%, #f472b6 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            without limits.
          </motion.span>
        </motion.h1>

        <motion.p variants={fadeUp} custom={3} initial="hidden" animate="visible"
          className="text-lg sm:text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Nexus gives your team a unified platform — blazing fast, enterprise-secure, and endlessly extensible — to ship what matters, faster than ever before.
        </motion.p>

        <motion.div variants={fadeUp} custom={4} initial="hidden" animate="visible" className="flex flex-col sm:flex-row items-center gap-4 mb-20">
          <GradientButton size="lg">Start building free</GradientButton>
          <GradientButton size="lg" variant="ghost">
            <motion.span animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
              <svg className="w-4 h-4 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </motion.span>
            Watch demo
          </GradientButton>
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate="visible" className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12 w-full max-w-2xl">
          {STATS.map((s, i) => (
            <motion.div key={s.label} variants={fadeUp} custom={5 + i} className="flex flex-col items-center gap-1">
              <span className="text-3xl sm:text-4xl font-black text-white" style={{ fontFamily: "'Syne', sans-serif" }}>{s.value}</span>
              <span className="text-xs text-zinc-500 uppercase tracking-widest" style={{ fontFamily: "'DM Sans', sans-serif" }}>{s.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
          style={{ border: "1px solid rgba(255,255,255,0.2)" }}>
          <div className="w-1 h-2 rounded-full bg-white opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function LogoStrip() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section ref={ref} className="relative py-16 px-6 overflow-hidden">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent, rgba(99,102,241,0.04), transparent)" }} />
      <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }}
        className="text-center text-xs uppercase tracking-[0.2em] text-zinc-600 mb-8"
        style={{ fontFamily: "'DM Sans', sans-serif" }}>Trusted by teams at</motion.p>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 }}
        className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
        {LOGOS.map((name, i) => (
          <motion.span key={name} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.1 + i * 0.07 }}
            className="text-zinc-600 hover:text-zinc-400 transition-colors text-base font-bold tracking-wide select-none cursor-default"
            style={{ fontFamily: "'Syne', sans-serif" }}>{name}</motion.span>
        ))}
      </motion.div>
    </section>
  );
}

function FeatureCard({ feature, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}>
      <GlassCard glow={feature.glow} className="p-6 h-full">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5"
          style={{ background: `linear-gradient(135deg, ${feature.glow?.replace("0.25", "0.15")}, transparent)`, border: "1px solid rgba(255,255,255,0.08)" }}>
          {feature.icon}
        </div>
        <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-white mb-3 bg-gradient-to-r ${feature.gradient}`}>
          <span className="w-1 h-1 rounded-full bg-white opacity-80" />New
        </div>
        <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>{feature.label}</h3>
        <p className="text-zinc-500 text-sm leading-relaxed" style={{ fontFamily: "'DM Sans', sans-serif" }}>{feature.desc}</p>
      </GlassCard>
    </motion.div>
  );
}

function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section className="relative py-28 px-6 sm:px-8 max-w-7xl mx-auto">
      <div ref={ref} className="text-center mb-16">
        <motion.span initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          className="inline-block text-xs uppercase tracking-[0.2em] text-indigo-400 mb-4"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>Everything you need</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black text-white leading-tight mb-4"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          Engineered for{" "}
          <span style={{ background: "linear-gradient(90deg,#6ee7f7,#818cf8,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>modern teams.</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.18 }}
          className="text-zinc-500 max-w-lg mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          One platform that replaces five tools. Built from the ground up to be fast, reliable, and a joy to use every day.
        </motion.p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f, i) => <FeatureCard key={f.label} feature={f} index={i} />)}
      </div>
    </section>
  );
}

function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const quotes = [
    { text: "Nexus completely replaced our chaotic stack. Every team ships faster.", name: "Priya Sharma", role: "CTO at Layers", avatar: "PS" },
    { text: "The real-time analytics alone paid for itself in the first month.", name: "James Ko", role: "Head of Eng, Runnable", avatar: "JK" },
    { text: "Best developer experience I've had in a decade. Not even close.", name: "Sofia Andrade", role: "Staff Engineer, Mesh", avatar: "SA" },
  ];
  return (
    <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto">
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {quotes.map((q, i) => (
          <motion.div key={q.name} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}>
            <GlassCard className="p-6 h-full flex flex-col gap-4">
              <div className="flex gap-1">{[...Array(5)].map((_, j) => <span key={j} className="text-amber-400 text-sm">★</span>)}</div>
              <p className="text-zinc-300 text-sm leading-relaxed flex-1" style={{ fontFamily: "'DM Sans', sans-serif" }}>"{q.text}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: "linear-gradient(135deg,#6366f1,#a855f7)" }}>{q.avatar}</div>
                <div>
                  <p className="text-white text-sm font-semibold" style={{ fontFamily: "'Syne', sans-serif" }}>{q.name}</p>
                  <p className="text-zinc-500 text-xs" style={{ fontFamily: "'DM Sans', sans-serif" }}>{q.role}</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section className="px-6 sm:px-8 pb-28 max-w-7xl mx-auto">
      <motion.div ref={ref} initial={{ opacity: 0, y: 36, scale: 0.98 }} animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl overflow-hidden p-12 sm:p-20 text-center"
        style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(168,85,247,0.1) 50%, rgba(6,182,212,0.08) 100%)", border: "1px solid rgba(99,102,241,0.25)", backdropFilter: "blur(30px)" }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(99,102,241,0.2), transparent 65%)", filter: "blur(40px)" }} />
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ border: "1px solid rgba(99,102,241,0.08)" }} />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ border: "1px solid rgba(168,85,247,0.05)" }} />

        <motion.span initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
          className="relative inline-block text-xs uppercase tracking-[0.2em] text-indigo-400 mb-5"
          style={{ fontFamily: "'DM Sans', sans-serif" }}>Get started today</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3, duration: 0.6 }}
          className="relative text-4xl sm:text-6xl font-black text-white mb-5 leading-tight"
          style={{ fontFamily: "'Syne', sans-serif" }}>
          Ready to ship{" "}
          <span style={{ background: "linear-gradient(90deg,#6ee7f7,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>faster?</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}
          className="relative text-zinc-400 max-w-md mx-auto mb-10" style={{ fontFamily: "'DM Sans', sans-serif" }}>
          Join 40 million builders. Free forever on starter. No credit card required.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}
          className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
          <GradientButton size="lg">Create free account</GradientButton>
          <button className="text-zinc-400 hover:text-white text-sm transition-colors underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400"
            style={{ fontFamily: "'DM Sans', sans-serif" }}>Talk to sales →</button>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t px-6 sm:px-8 py-10" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-black text-white" style={{ background: "linear-gradient(135deg,#6ee7f7,#a855f7)" }}>N</span>
          <span className="text-white text-sm font-bold" style={{ fontFamily: "'Syne', sans-serif" }}>Nexus</span>
        </div>
        <p className="text-zinc-700 text-xs" style={{ fontFamily: "'DM Sans', sans-serif" }}>© 2026 Nexus Inc. All rights reserved.</p>
        <div className="flex gap-6">
          {["Privacy", "Terms", "Contact"].map((l) => (
            <a key={l} href="#" className="text-zinc-600 hover:text-zinc-300 text-xs transition-colors" style={{ fontFamily: "'DM Sans', sans-serif" }}>{l}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800;900&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #05050e; color: #fff; -webkit-font-smoothing: antialiased; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #05050e; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.45); border-radius: 9999px; }
        ::selection { background: rgba(99,102,241,0.35); color: #fff; }
      `}</style>
      <div style={{ background: "#05050e", minHeight: "100vh" }}>
        <Navbar />
        <Hero />
        <LogoStrip />
        <FeaturesSection />
        <SocialProof />
        <CTABanner />
        <Footer />
      </div>
    </>
  );
}
