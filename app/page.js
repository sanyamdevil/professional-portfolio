"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useInView,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  MessageCircle,
  ExternalLink,
  Code2,
  Layers,
  Zap,
  Rocket,
  ChevronDown,
  ArrowUpRight,
  Terminal,
  Globe,
  Server,
  Database,
  Cpu,
  Sparkles,
  Star,
  Coffee,
  Menu,
  X,
  MapPin,
  Briefcase,
  Award,
  TrendingUp,
  Heart,
  Send,
} from "lucide-react";

/* ══════════════════════════ DATA ══════════════════════════ */

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const SKILLS = [
  { name: "Next.js", level: 98, icon: Globe, color: "#00ff88" },
  { name: "React.js", level: 96, icon: Code2, color: "#61DAFB" },
  { name: "Node.js", level: 90, icon: Server, color: "#68A063" },
  { name: "Tailwind CSS", level: 95, icon: Layers, color: "#38BDF8" },
  { name: "MongoDB", level: 85, icon: Database, color: "#4DB33D" },
  { name: "PostgreSQL", level: 82, icon: Database, color: "#336791" },
  { name: "REST APIs", level: 92, icon: Cpu, color: "#FF6B35" },
  { name: "Framer Motion", level: 88, icon: Sparkles, color: "#BB4CFF" },
  { name: "Docker", level: 75, icon: Terminal, color: "#2496ED" },
  { name: "Git & GitHub", level: 94, icon: Github, color: "#F05032" },
];

const PROJECTS = [
  {
    id: 1,
    title: "Gym Website",
    desc: "A high-energy fitness platform with animated hero sections, membership plans, class schedules, and trainer profiles. Built for maximum engagement and conversions.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "https://gym-dusky-iota.vercel.app/",
    accent: "#ff6b35",
    emoji: "🏋️",
  },
  {
    id: 2,
    title: "Ayurveda Website",
    desc: "A serene and elegant platform for an Ayurvedic wellness brand featuring product showcases, treatment information, and holistic health content.",
    tags: ["Next.js", "Tailwind CSS", "React"],
    link: "https://pancha-cure.vercel.app/",
    accent: "#4ade80",
    emoji: "🌿",
  },
  {
    id: 3,
    title: "Cracker Business",
    desc: "Vibrant e-commerce site for a Diwali cracker business with product categories, festive design, contact forms, and a fully responsive mobile experience.",
    tags: ["Next.js", "Tailwind CSS", "React"],
    link: "https://diwali-cracker.vercel.app/",
    accent: "#facc15",
    emoji: "🎆",
  },
  {
    id: 4,
    title: "Music Band Website",
    desc: "A dark, atmospheric website for a music band featuring discography, upcoming shows, band member bios, and an immersive audio-visual experience.",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "https://band-war.vercel.app/",
    accent: "#a78bfa",
    emoji: "🎸",
  },
  {
    id: 5,
    title: "Educational Platform",
    desc: "A comprehensive educational website for semester resources including notes, question papers, syllabus, and study materials for students.",
    tags: ["Next.js", "React", "Tailwind CSS"],
    link: "https://semester-3-one.vercel.app/",
    accent: "#38bdf8",
    emoji: "📚",
  },
];

const SOCIALS = [
  { label: "WhatsApp", sub: "+91 9253387812", href: "https://wa.me/919253387812", Icon: MessageCircle, bg: "#25D366" },
  { label: "Email", sub: "sanyamcsekuk@gmail.com", href: "mailto:sanyamcsekuk@gmail.com", Icon: Mail, bg: "#EA4335" },
  { label: "LinkedIn", sub: "sanyam-mehta-729295327", href: "https://www.linkedin.com/in/sanyam-mehta-729295327/", Icon: Linkedin, bg: "#0077B5" },
  { label: "Instagram", sub: "@sanyam.mehta.13", href: "https://www.instagram.com/sanyam.mehta.13/", Icon: Instagram, bg: "#E1306C" },
  { label: "YouTube", sub: "Sanyam", href: "https://www.youtube.com/@Sanyam13-code", Icon: Youtube, bg: "#FF0000" },
];

const TECH_TAGS = [
  "Next.js","React","Node.js","Tailwind","MongoDB","PostgreSQL",
  "Prisma","Redis","Docker","AWS","Vercel","Framer Motion","GraphQL",
];

const STATS = [
  { n: 1, suffix: "+", label: "Years Exp", Icon: Briefcase },
  { n: 30, suffix: "+", label: "Projects", Icon: Rocket },
  { n: 20, suffix: "+", label: "Clients", Icon: Heart },
  { n: 5, suffix: "★", label: "Avg Rating", Icon: Star },
];

/* ══════════════════════════ DETERMINISTIC PARTICLES ══════════════════════════
   FIX: Using a seeded pseudo-random generator so SSR and client produce
   identical values — eliminating the React hydration mismatch.
*/
function seededRand(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

function buildParticles() {
  const rand = seededRand(42);
  const colors = ["#00ff88","#00c9ff","#a78bfa","#ff6b35","#facc15"];
  return Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: rand() * 100,
    y: rand() * 100,
    s: rand() * 2.5 + 1,
    dur: rand() * 12 + 10,
    del: rand() * 6,
    color: colors[i % 5],
  }));
}

// Created once at module level — same on server and client
const PARTICLES = buildParticles();

function Particles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {PARTICLES.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.s,
            height: p.s,
            background: p.color,
          }}
          animate={{ y: [-25, 25, -25], x: [-12, 12, -12], opacity: [0.08, 0.35, 0.08], scale: [1, 1.5, 1] }}
          transition={{ duration: p.dur, delay: p.del, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

/* ══════════════════════════ PROFESSIONAL PHOTO ══════════════════════════ */
function ProfilePhoto() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative float-anim">
      {/* Rotating gradient ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        className="absolute -inset-[3px] rounded-full z-0"
        style={{
          background: "conic-gradient(from 0deg, #00ff88, #00c9ff, #a78bfa, #ff6b35, #00ff88)",
          borderRadius: "50%",
        }}
      />
      {/* Inner dark border to separate ring from photo */}
      <div
        className="absolute -inset-0 rounded-full z-[1]"
        style={{ background: "#040404", borderRadius: "50%", margin: "3px" }}
      />

      {/* Photo container */}
      <div
        className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden z-[2]"
        style={{
          boxShadow: "0 0 50px rgba(0,255,136,0.3), 0 0 100px rgba(0,201,255,0.15), inset 0 0 0 2px rgba(255,255,255,0.06)",
          margin: "3px",
        }}
      >
        {!imgError ? (
          <img
            src="/sam2.jpg"
            alt="Sanyam Mehta"
            className="w-full h-full object-cover object-center"
            style={{ filter: "contrast(1.05) brightness(1.02)" }}
            onError={() => setImgError(true)}
          />
        ) : (
          /* Professional fallback — monogram on gradient */
          <div
            className="w-full h-full flex flex-col items-center justify-center select-none"
            style={{
              background: "linear-gradient(145deg, #0a1628 0%, #0d1f0d 50%, #0a1628 100%)",
            }}
          >
            {/* Subtle grid lines inside */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,255,136,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.4) 1px,transparent 1px)",
                backgroundSize: "16px 16px",
              }}
            />
            {/* Monogram */}
            <span
              className="relative z-10 font-extrabold text-3xl sm:text-4xl tracking-tight"
              style={{
                fontFamily: "'Syne', sans-serif",
                background: "linear-gradient(135deg, #00ff88, #00c9ff)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "none",
                filter: "drop-shadow(0 0 12px rgba(0,255,136,0.6))",
              }}
            >
              SM
            </span>
            <span
              className="relative z-10 text-[9px] tracking-[0.3em] uppercase mt-1"
              style={{ color: "rgba(0,255,136,0.5)", fontFamily: "'DM Mono', monospace" }}
            >
              Full Stack
            </span>
          </div>
        )}
      </div>

      {/* "Available" green dot badge */}
      <motion.div
        animate={{ scale: [1, 1.25, 1], opacity: [1, 0.6, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-2 right-2 z-[3] w-4 h-4 rounded-full border-2 border-[#040404] bg-[#00ff88]"
        title="Available for work"
      />
    </div>
  );
}

/* ══════════════════════════ ANIMATED COUNTER ══════════════════════════ */
function Counter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let c = 0;
    const step = () => {
      c += Math.ceil((value - c) / 7) || 1;
      if (c >= value) { setCount(value); return; }
      setCount(c);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ══════════════════════════ SKILL BAR ══════════════════════════ */
function SkillBar({ name, level, icon: Icon, color, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: index * 0.065, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <div className="flex items-center gap-2">
          <Icon className="w-3.5 h-3.5" style={{ color }} />
          <span className="text-sm text-gray-300 font-medium" style={{ fontFamily: "'Syne', sans-serif" }}>
            {name}
          </span>
        </div>
        <motion.span
          className="text-xs font-bold font-mono"
          style={{ color }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: index * 0.065 + 0.5 }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <motion.div
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: `linear-gradient(90deg, ${color}cc, ${color})` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ delay: index * 0.065 + 0.2, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
            initial={{ x: "-100%" }}
            animate={inView ? { x: "400%" } : {}}
            transition={{ delay: index * 0.065 + 0.9, duration: 0.8 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════ PROJECT CARD ══════════════════════════ */
function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 200, damping: 25 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), { stiffness: 200, damping: 25 });

  const onMouseMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onMouseLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.92 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="group relative rounded-2xl border border-white/[0.09] bg-white/[0.025] overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(ellipse at 50% 0%, ${project.accent}25 0%, transparent 65%)` }}
      />
      <motion.div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
        initial={{ scaleX: 0, opacity: 0 }}
        whileHover={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.12 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl select-none"
            style={{ background: `${project.accent}18`, border: `1px solid ${project.accent}35` }}
          >
            {project.emoji}
          </motion.div>
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, rotate: 8 }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-xl flex items-center justify-center border border-white/10 text-gray-600 hover:text-white hover:border-white/30 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>

        <h3
          className="text-lg font-bold text-white mb-2"
          style={{ fontFamily: "'Syne', sans-serif" }}
        >
          <motion.span
            className="inline-block"
            whileHover={{ color: project.accent }}
            transition={{ duration: 0.2 }}
          >
            {project.title}
          </motion.span>
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4">{project.desc}</p>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-gray-600"
              style={{ fontFamily: "'DM Mono', monospace" }}
            >
              {tag}
            </span>
          ))}
        </div>

        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold group/link"
          style={{ color: project.accent, fontFamily: "'Syne', sans-serif" }}
          whileHover={{ x: 3 }}
        >
          View Live
          <motion.span
            animate={{ x: [0, 3, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </motion.span>
        </motion.a>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════ SECTION HEADER ══════════════════════════ */
function SectionHeader({ num, label }) {
  return (
    <div className="flex items-center gap-4 mb-14">
      <motion.span
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="text-xs text-[#00ff88] tracking-[0.22em] uppercase shrink-0"
        style={{ fontFamily: "'DM Mono', monospace" }}
      >
        {num} / {label}
      </motion.span>
      <motion.div
        className="flex-1 h-px bg-gradient-to-r from-white/15 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ originX: 0 }}
      />
    </div>
  );
}

/* ══════════════════════════ MAIN ══════════════════════════ */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -60]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        html { scroll-behavior: smooth; }

        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg,#00ff88,#00c9ff); border-radius: 3px; }

        .glow { text-shadow: 0 0 35px rgba(0,255,136,0.5), 0 0 70px rgba(0,255,136,0.2); }

        @keyframes floatY {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }
        .float-anim { animation: floatY 5s ease-in-out infinite; }

        .noise {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
        }
      `}</style>

      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-[9990] origin-left"
        style={{ width: progressWidth, background: "linear-gradient(90deg,#00ff88,#00c9ff,#a78bfa)" }}
      />

      {/* Static backgrounds */}
      <div className="fixed inset-0 z-0 bg-[#040404]" />
      <div className="fixed inset-0 z-0 noise pointer-events-none" />
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,255,136,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.022) 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <Particles />
      <div
        className="fixed top-[-20%] left-[-10%] w-[70vw] h-[70vw] max-w-3xl max-h-3xl rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle,rgba(0,255,136,0.045) 0%,transparent 65%)" }}
      />
      <div
        className="fixed bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] max-w-3xl rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle,rgba(0,201,255,0.04) 0%,transparent 65%)" }}
      />

      <div className="relative z-10 min-h-screen text-white" style={{ fontFamily: "'DM Mono',monospace" }}>

        {/* ════════ NAV ════════ */}
        <motion.nav
          initial={{ y: -70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 sm:px-8 lg:px-16 py-4 border-b border-white/[0.055]"
          style={{ backdropFilter: "blur(24px)", background: "rgba(4,4,4,0.82)" }}
        >
          <motion.a href="#" whileHover={{ scale: 1.04 }} className="flex items-center gap-2.5 shrink-0">
            <motion.div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: "#00ff88" }}
              whileHover={{ rotate: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Code2 className="w-4 h-4 text-black" />
            </motion.div>
            <span className="text-sm font-extrabold" style={{ fontFamily: "'Syne',sans-serif" }}>
              SM<span style={{ color: "#00ff88" }}>.</span>
            </span>
          </motion.a>

          <div className="hidden md:flex items-center gap-7">
            {NAV.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.08, duration: 0.45 }}
                className="relative text-xs text-gray-400 hover:text-white transition-colors duration-200 group"
                style={{ fontFamily: "'Syne',sans-serif", letterSpacing: "0.08em" }}
              >
                {link.label.toUpperCase()}
                <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#00ff88] group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(0,255,136,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="text-xs px-5 py-2.5 rounded-xl text-black font-extrabold tracking-wide"
              style={{ background: "#00ff88", fontFamily: "'Syne',sans-serif" }}
            >
              HIRE ME
            </motion.a>
          </div>

          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen
                ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X className="w-5 h-5" /></motion.span>
                : <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu className="w-5 h-5" /></motion.span>
              }
            </AnimatePresence>
          </motion.button>
        </motion.nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scaleY: 0.95 }}
              animate={{ opacity: 1, y: 0, scaleY: 1 }}
              exit={{ opacity: 0, y: -10, scaleY: 0.95 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              style={{ transformOrigin: "top", backdropFilter: "blur(24px)", background: "rgba(4,4,4,0.96)" }}
              className="fixed inset-x-0 top-[65px] z-40 border-b border-white/10"
            >
              <div className="flex flex-col px-6 py-5 gap-0.5">
                {NAV.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                    onClick={() => setMenuOpen(false)}
                    className="py-3.5 text-sm text-gray-400 hover:text-[#00ff88] transition-colors border-b border-white/[0.05] last:border-0"
                    style={{ fontFamily: "'Syne',sans-serif" }}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 py-3 text-center text-black font-extrabold rounded-xl text-sm"
                  style={{ background: "#00ff88", fontFamily: "'Syne',sans-serif" }}
                >
                  HIRE ME
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ════════ HERO ════════ */}
        <section className="relative min-h-screen flex flex-col justify-center items-center px-5 sm:px-8 pt-24 pb-16 overflow-hidden">
          <motion.div style={{ y: heroY }} className="w-full max-w-6xl mx-auto">

            {/* available badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center mb-10"
            >
              <motion.div
                animate={{ boxShadow: ["0 0 0 rgba(0,255,136,0.25)","0 0 22px rgba(0,255,136,0.55)","0 0 0 rgba(0,255,136,0.25)"] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="flex items-center gap-2.5 text-xs border border-[#00ff88]/35 px-4 py-2 rounded-full"
                style={{ background: "rgba(0,255,136,0.06)", fontFamily: "'DM Mono',monospace", color: "#00ff88" }}
              >
                <motion.span
                  animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="w-2 h-2 rounded-full bg-[#00ff88] inline-block"
                />
                Available for work · Open to opportunities
              </motion.div>
            </motion.div>

            {/* main heading */}
            <div className="text-center mb-6">
              <div className="overflow-hidden mb-1">
                <motion.h1
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[clamp(3.2rem,10vw,8rem)] font-extrabold leading-none tracking-tighter text-white"
                  style={{ fontFamily: "'Syne',sans-serif" }}
                >
                  Sanyam
                </motion.h1>
              </div>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: 80, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[clamp(3.2rem,10vw,8rem)] font-extrabold leading-none tracking-tighter text-transparent"
                  style={{
                    fontFamily: "'Syne',sans-serif",
                    WebkitTextStroke: "1.5px rgba(255,255,255,0.22)",
                  }}
                >
                  Mehta
                </motion.h1>
              </div>
            </div>

            {/* ── Professional Photo ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.9, type: "spring", stiffness: 130 }}
              className="flex justify-center mb-8"
            >
              <ProfilePhoto />
            </motion.div>

            {/* role + location */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.55 }}
              className="flex flex-wrap items-center justify-center gap-3 mb-5"
            >
              {["Full Stack Developer", "Next.js Specialist", "UI Craftsman"].map((r, i) => (
                <motion.span
                  key={i}
                  whileHover={{ y: -3, borderColor: "#00ff88", color: "#00ff88" }}
                  className="text-xs sm:text-sm text-gray-500 px-3 py-1 rounded-full border border-white/10 transition-all duration-200"
                >
                  {i > 0 && <span className="text-[#00ff88] mr-1.5">✦</span>}
                  {r}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center justify-center gap-2 text-xs text-gray-600 mb-8"
            >
              <MapPin className="w-3.5 h-3.5 text-[#00ff88]" />
              India — Building globally
            </motion.div>

            {/* desc */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.95, duration: 0.55 }}
              className="text-center text-gray-500 max-w-lg mx-auto text-sm leading-relaxed mb-10"
            >
              I architect and ship high-performance web applications — pixel-perfect UIs to robust APIs. Every project is fast by default, beautiful by design, and built to scale.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.5 }}
              className="flex flex-wrap gap-4 justify-center mb-16"
            >
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.06, boxShadow: "0 0 30px rgba(0,255,136,0.45)" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm text-black"
                style={{ background: "linear-gradient(135deg,#00ff88,#00e677)", fontFamily: "'Syne',sans-serif" }}
              >
                <Rocket className="w-4 h-4" /> View Projects
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.06, borderColor: "rgba(0,255,136,0.4)", color: "#00ff88" }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm text-gray-400 border border-white/10 transition-colors"
                style={{ fontFamily: "'Syne',sans-serif" }}
              >
                <Coffee className="w-4 h-4" /> Let&apos;s Talk
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto"
            >
              {STATS.map(({ n, suffix, label, Icon }, i) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.06, borderColor: "rgba(0,255,136,0.3)" }}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.3 + i * 0.07, duration: 0.45 }}
                  className="flex flex-col items-center gap-1.5 p-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-sm transition-colors duration-300"
                >
                  <Icon className="w-4 h-4 text-[#00ff88] mb-0.5" />
                  <div className="text-2xl font-extrabold glow" style={{ color: "#00ff88", fontFamily: "'Syne',sans-serif" }}>
                    <Counter value={n} suffix={suffix} />
                  </div>
                  <div className="text-[10px] text-gray-600 tracking-widest uppercase">{label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          >
            <span className="text-[10px] text-gray-700 tracking-[0.3em] uppercase">scroll</span>
            <motion.div animate={{ y: [0, 9, 0] }} transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}>
              <ChevronDown className="w-4 h-4 text-[#00ff88]/60" />
            </motion.div>
          </motion.div>
        </section>

        {/* ════════ ABOUT ════════ */}
        <section id="about" className="py-24 sm:py-32 px-5 sm:px-8 lg:px-16 border-t border-white/[0.05]">
          <div className="max-w-6xl mx-auto">
            <SectionHeader num="01" label="About" />

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: "'Syne',sans-serif" }}>
                  Building the web,{" "}
                  <br />
                  <span className="text-[#00ff88] glow">one commit</span> at a time.
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  I&apos;m Sanyam Mehta — a full-stack developer obsessed with clean architecture, developer experience, and pushing Next.js to its limits. I specialize in production-grade apps that are fast by default and beautiful by design.
                </p>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  From SaaS platforms to e-commerce to marketing sites — I bring both engineering rigor and design sensibility to every single line of code. If it ships, it ships right.
                </p>

                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: <Award className="w-3.5 h-3.5" />, text: "1+ Years Experience" },
                    { icon: <TrendingUp className="w-3.5 h-3.5" />, text: "Production Ready Code" },
                    { icon: <Globe className="w-3.5 h-3.5" />, text: "5+ Live Projects" },
                  ].map((b, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ y: -2 }}
                      className="flex items-center gap-2 text-xs text-gray-400 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.02]"
                    >
                      <span className="text-[#00ff88]">{b.icon}</span>
                      {b.text}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { Icon: Zap, title: "Performance First", desc: "Core Web Vitals obsessed. Zero jank, maximum speed.", col: "#facc15" },
                  { Icon: Layers, title: "Clean Architecture", desc: "Scalable patterns, modular, maintainable systems.", col: "#60a5fa" },
                  { Icon: Star, title: "Design Aware", desc: "Pixel-perfect UI with genuine design sensibility.", col: "#f472b6" },
                  { Icon: Rocket, title: "Ship Fast", desc: "Idea to production — fast, without cutting corners.", col: "#4ade80" },
                ].map(({ Icon, title, desc, col }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 22, scale: 0.93 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ y: -5, borderColor: `${col}45` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.09, duration: 0.5 }}
                    className="p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] transition-all duration-300 group"
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                      style={{ background: `${col}15` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: col }} />
                    </div>
                    <div className="text-sm font-bold text-white mb-1" style={{ fontFamily: "'Syne',sans-serif" }}>{title}</div>
                    <div className="text-xs text-gray-500 leading-relaxed">{desc}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ════════ SKILLS ════════ */}
        <section id="skills" className="py-24 sm:py-32 px-5 sm:px-8 lg:px-16 border-t border-white/[0.05]">
          <div className="max-w-6xl mx-auto">
            <SectionHeader num="02" label="Skills" />

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold mb-5 leading-tight" style={{ fontFamily: "'Syne',sans-serif" }}>
                  My tech stack —<br />
                  <span className="text-[#00ff88]">battle tested</span>
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  Refined through dozens of production deployments. These aren&apos;t just tools I know — they&apos;re tools I genuinely love and master daily.
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECH_TAGS.map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, scale: 0.75 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      whileHover={{ y: -3, borderColor: "#00ff88", color: "#00ff88", scale: 1.05 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, duration: 0.3 }}
                      className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-gray-500 transition-all duration-200"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                className="space-y-4"
              >
                {SKILLS.map((s, i) => (
                  <SkillBar key={s.name} {...s} index={i} />
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ════════ PROJECTS ════════ */}
        <section id="projects" className="py-24 sm:py-32 px-5 sm:px-8 lg:px-16 border-t border-white/[0.05]">
          <div className="max-w-6xl mx-auto">
            <SectionHeader num="03" label="Projects" />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight" style={{ fontFamily: "'Syne',sans-serif" }}>
                Things I&apos;ve <span className="text-[#00ff88] glow">shipped</span>
              </h2>
              <p className="text-gray-500 text-sm mt-3 max-w-md">
                Real projects · Live on production · Real users
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {PROJECTS.map((p, i) => (
                <ProjectCard key={p.id} project={p} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* ════════ CONTACT ════════ */}
        <section id="contact" className="py-24 sm:py-32 px-5 sm:px-8 lg:px-16 border-t border-white/[0.05]">
          <div className="max-w-6xl mx-auto">
            <SectionHeader num="04" label="Contact" />

            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
              >
                <h2 className="text-4xl sm:text-5xl font-bold mb-5 leading-tight" style={{ fontFamily: "'Syne',sans-serif" }}>
                  Let&apos;s build something
                  <br />
                  <span className="text-[#00ff88] glow">extraordinary</span>
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm">
                  Have a project in mind? Looking for a Next.js expert to join your team? I&apos;m open to freelance work and full-time roles. Let&apos;s talk.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-2.5 text-sm text-gray-400">
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <a href="https://wa.me/919253387812" className="hover:text-[#25D366] transition-colors">+91 9253387812</a>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-gray-400">
                    <Mail className="w-4 h-4 text-[#EA4335]" />
                    <a href="mailto:sanyamcsekuk@gmail.com" className="hover:text-[#EA4335] transition-colors">sanyamcsekuk@gmail.com</a>
                  </div>
                </div>

                <motion.a
                  href="https://wa.me/919253387812"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(0,255,136,0.35)" }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-sm text-black"
                  style={{ background: "linear-gradient(135deg,#00ff88,#00c9ff)", fontFamily: "'Syne',sans-serif" }}
                >
                  <Send className="w-4 h-4" /> Start a Conversation
                </motion.a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.12 }}
                className="space-y-3"
              >
                <p className="text-[10px] text-gray-700 tracking-[0.25em] uppercase mb-4">
                  Find me across the web
                </p>
                {SOCIALS.map(({ label, sub, href, Icon, bg }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 5, borderColor: `${bg}50` }}
                    whileTap={{ scale: 0.98 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] group transition-all duration-200"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200"
                      style={{ background: `${bg}18`, border: `1px solid ${bg}35`, color: bg }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-white group-hover:text-[#00ff88] transition-colors duration-200" style={{ fontFamily: "'Syne',sans-serif" }}>
                        {label}
                      </div>
                      <div className="text-xs text-gray-600 truncate mt-0.5">{sub}</div>
                    </div>
                    <motion.div
                      animate={{ x: [0, 2, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <ArrowUpRight className="w-4 h-4 text-gray-700 group-hover:text-[#00ff88] transition-colors shrink-0" />
                    </motion.div>
                  </motion.a>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* ════════ FOOTER ════════ */}
        <footer className="border-t border-white/[0.05] py-8 px-5 sm:px-8 lg:px-16">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <motion.div whileHover={{ scale: 1.04 }} className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#00ff88] flex items-center justify-center">
                <Code2 className="w-3.5 h-3.5 text-black" />
              </div>
              <span className="text-sm font-extrabold text-[#00ff88]" style={{ fontFamily: "'Syne',sans-serif" }}>
                Sanyam Mehta
              </span>
            </motion.div>
            <span className="text-xs text-gray-700 text-center" style={{ fontFamily: "'DM Mono',monospace" }}>
              © {new Date().getFullYear()} — Built with Next.js · Framer Motion · ❤️
            </span>
            <motion.a
              href="#"
              whileHover={{ y: -3, color: "#00ff88" }}
              className="text-xs text-gray-600 transition-colors"
            >
              Back to top ↑
            </motion.a>
          </div>
        </footer>

      </div>
    </>
  );
}