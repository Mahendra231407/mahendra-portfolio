import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ArrowUpRight,
  Trophy,
  Rocket,
  Award,
  GraduationCap,
  Briefcase,
  Menu,
  X,
  ExternalLink,
  Code2,
  Layers,
  Sparkles,
  Globe,
  Wrench,
  Network,
  FileText,
} from "lucide-react";
import profilePic from "./assets/profile.jpg";
import {
  profile,
  nav,
  skills,
  projects,
  internship,
  achievements,
  certifications,
  education,
} from "./data";
import "./App.css";

/* Optional: put your resume PDF in the /public folder (e.g. public/resume.pdf)
   and set this to "/resume.pdf". While empty, the Resume button is hidden. */
const RESUME_URL = "/resume.pdf";

const ROLES = ["Aspiring Software Engineer", "Python Developer", "AI/ML Enthusiast"];

const CURRENT_YEAR = new Date().getFullYear();

const skillIcons = {
  Programming: Code2,
  "Frameworks & Libraries": Layers,
  "AI & API Integration": Sparkles,
  "Web Technologies": Globe,
  "Tools & Platforms": Wrench,
  Networking: Network,
};

/* ---------- Brand icons (inline SVG) ---------- */
const LinkedInIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
);
const GitHubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

/* ---------- Helpers ---------- */
function useTyping(words, typeSpeed = 70, deleteSpeed = 35, pause = 1500) {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let timer;
    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => i + 1);
      }, 0);
    } else {
      timer = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduce, typeSpeed, deleteSpeed, pause]);

  return reduce ? words[0] : text;
}

/* ---------- Reveal Wrapper (scroll-triggered section reveal) ---------- */
function Reveal({ children, className = "", once = true }) {
  return (
    <motion.div
      className={`reveal-wrapper ${className}`}
      initial={{ opacity: 1 }}
      whileInView={{ y: [0, -10, 0] }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["home", ...nav.map(([id]) => id)];
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`navbar ${scrolled ? "scrolled" : ""}`}
    >
      <div className="container nav-inner">
        <a href="#home" className="brand" aria-label="Go to top">
          <span className="brand-mark">MB</span>
          <span className="brand-name">Mahendra Babu</span>
        </a>
        <nav aria-label="Primary" className={`nav-links ${open ? "open" : ""}`}>
          {nav.map(([id, label]) => (
            <motion.a
              key={id}
              href={`#${id}`}
              className={active === id ? "active" : ""}
              aria-current={active === id ? "true" : undefined}
              onClick={() => setOpen(false)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              {label}
            </motion.a>
          ))}
        </nav>
        <button
          className="menu-btn"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          whileTap={{ scale: 0.95 }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </motion.header>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const typed = useTyping(ROLES);
  return (
    <motion.section
      id="home"
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container hero-grid">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.p
            className="hero-hello"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          >
            Hello, my name is
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            {profile.name}
          </motion.h1>
          <motion.p
            className="hero-typing"
            aria-label={profile.headline}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          >
            I am an&nbsp;<span className="typed">{typed}</span>
          </motion.p>
          <motion.p
            className="hero-intro"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease: "easeOut" }}
          >
            I build Python applications, machine learning security tools and LLM-powered solutions, and I
            enjoy turning real-world engineering problems into dependable software.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55, ease: "easeOut" }}
          >
            <a href="#projects" className="btn btn-primary" whileTap={{ scale: 0.95 }}>
              View My Projects <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn-secondary" whileTap={{ scale: 0.95 }}>
              Contact Me
            </a>
            {RESUME_URL && (
              <a href={RESUME_URL} className="btn btn-secondary" target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.95 }}>
                <FileText size={16} /> Resume
              </a>
            )}
          </motion.div>
          <motion.div
            className="hero-social"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65, ease: "easeOut" }}
          >
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" whileTap={{ scale: 0.92 }}>
              <LinkedInIcon size={20} />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" whileTap={{ scale: 0.92 }}>
              <GitHubIcon size={20} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Send an email" whileTap={{ scale: 0.92 }}>
              <Mail size={20} />
            </a>
            <span className="loc">
              <MapPin size={16} /> {profile.location}
            </span>
          </motion.div>
        </motion.div>
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: "easeOut" }}
        >
          <div className="portrait-frame">
            <img src={profilePic} alt={`Portrait of ${profile.name}`} />
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

/* ---------- Cursor Sparkle Trail ---------- */
function CursorSparkle() {
  const containerRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(hover: none)").matches;

    if (!isFinePointer || isTouch || prefersReduce) return;

    const container = containerRef.current;
    if (!container) return;

    let lastTime = 0;
    const colors = ["#ffffff", "#e8f0fb", "#d1e3f5", "#c9d6e8", "#ffffff"];
    const sizeRange = [3, 5, 7];

    const createSparkle = (clientX, clientY) => {
      const now = performance.now();
      if (now - lastTime < 45) return;
      lastTime = now;

      const rect = container.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const sparkle = document.createElement("div");
      sparkle.className = "sparkle";

      const isStar = Math.random() < 0.18;
      const size = sizeRange[Math.floor(Math.random() * sizeRange.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const driftX = (Math.random() - 0.5) * 20;
      const driftY = -20 - Math.random() * 20;

      sparkle.style.left = `${x}px`;
      sparkle.style.top = `${y}px`;
      sparkle.style.width = `${size}px`;
      sparkle.style.height = `${size}px`;
      sparkle.style.background = color;
      sparkle.style.setProperty("--drift-x", `${driftX}px`);
      sparkle.style.setProperty("--drift-y", `${driftY}px`);

      if (isStar) {
        sparkle.style.clipPath = "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)";
      }

      container.appendChild(sparkle);

      const onAnimationEnd = () => {
        sparkle.remove();
        sparkle.removeEventListener("animationend", onAnimationEnd);
      };
      sparkle.addEventListener("animationend", onAnimationEnd);
    };

    container.addEventListener("mousemove", createSparkle);
    return () => container.removeEventListener("mousemove", createSparkle);
  }, []);

  return <div ref={containerRef} className="sparkle-container" />;
}

/* ---------- Sections ---------- */
function Section({ id, title, intro, alt, children }) {
  return (
    <motion.section
      id={id}
      className={`section ${alt ? "section-alt" : ""}`}
      aria-labelledby={`${id}-title`}
      whileInView={{ y: [0, -12, 0] }}
      initial={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <Reveal className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </Reveal>
        <Reveal>{children}</Reveal>
      </div>
    </motion.section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <Section id="about" title="Know who I am" intro="A computer science student focused on building dependable software.">
      <div className="about-grid">
        <motion.div className="about-text" whileInView={{ y: [0, -12, 0] }} initial={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
          <p>{profile.summary}</p>
          <p>
            I am especially interested in software engineering, AI and machine learning, Generative AI and
            LLM applications, and solving real-world engineering problems.
          </p>
        </motion.div>
        <motion.aside className="facts-card" aria-label="Quick facts" whileInView={{ y: [0, -12, 0] }} initial={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <h3>At a glance</h3>
          <ul>
            <li>
              <GraduationCap size={18} />
              <span>
                B.Tech, Computer Science and Engineering
                <small>Ramachandra College of Engineering, Eluru</small>
              </span>
            </li>
            <li>
              <Award size={18} />
              <span>
                CGPA 7.99/10
                <small>Expected graduation: 2027</small>
              </span>
            </li>
            <li>
              <MapPin size={18} />
              <span>
                {profile.location}
                <small>Open to software engineering roles</small>
              </span>
            </li>
          </ul>
        </motion.aside>
      </div>
    </Section>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  return (
    <Section id="skills" title="Technical skills" intro="The languages, tools and concepts I work with." alt>
      <motion.div className="skills-grid">
        {skills.map((group) => {
          const Icon = skillIcons[group.title] || Code2;
          return (
            <motion.div
              className="skill-card"
              key={group.title}
              whileInView={{ y: [0, -12, 0] }}
              initial={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 * skills.indexOf(group), ease: "easeOut" }}
            >
              <div className="skill-icon">
                <Icon size={22} />
              </div>
              <h3>{group.title}</h3>
              <div className="tag-row">
                {group.items.map((s) => (
                  <motion.span
                    key={s}
                    className="tag"
                    whileInView={{ scale: [1, 1.05, 1] }}
                    initial={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.3, delay: 0.1 * group.items.indexOf(s), ease: "easeOut" }}
                  >
                    {s}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}

/* ---------- Tilt Card (3D cursor tilt + specular highlight) ---------- */
function TiltCard({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 28 });
  const springY = useSpring(y, { stiffness: 220, damping: 28 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const halfW = rect.width / 2;
    const halfH = rect.height / 2;
    const rotateY = ((cx - halfW) / halfW) * 7;
    const rotateX = ((cy - halfH) / halfH) * -7;
    x.set(rotateY);
    y.set(rotateX);
    e.currentTarget.style.setProperty("--mx", `${(cx / rect.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${(cy / rect.height) * 100}%`);
  };

  const handleMouseLeave = (e) => {
    x.set(0);
    y.set(0);
    e.currentTarget.style.setProperty("--mx", "50%");
    e.currentTarget.style.setProperty("--my", "50%");
  };

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `rotateX(${springY}deg) rotateY(${springX}deg)`,
        transition: "transform 300ms ease-out",
      }}
    >
      <div className="tilt-highlight" />
      {children}
    </motion.div>
  );
}

/* ---------- Projects ---------- */
function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Selected technical work.">
      <motion.div className="project-grid">
        {projects.map((p) => (
          <TiltCard
            key={p.title}
            className="project-card"
            whileInView={{ y: [0, -12, 0] }}
            initial={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 * projects.indexOf(p), ease: "easeOut" }}
          >
            <h3>{p.title}</h3>
            <p className="project-desc">{p.description}</p>
            <ul className="check-list">
              {p.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="project-foot">
              <div className="tag-row">
                {p.tech.map((t) => (
                  <motion.span key={t} className="tag" whileHover={{ scale: 1.05 }}>{t}</motion.span>
                ))}
              </div>
              {(p.github || p.demo) && (
                <div className="project-links">
                  {p.github && (
                    <a className="btn btn-secondary btn-sm" href={p.github} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.95 }}>
                      <GitHubIcon size={15} /> Code
                    </a>
                  )}
                  {p.demo && (
                    <a className="btn btn-primary btn-sm" href={p.demo} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.95 }}>
                      <ExternalLink size={15} /> Live demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </TiltCard>
        ))}
      </motion.div>
    </Section>
  );
}

/* ---------- Experience ---------- */
function Experience() {
  return (
    <Section id="experience" title="Internship experience" intro="Hands-on exposure to Generative AI." alt>
      <motion.div className="timeline">
        <motion.div className="timeline-item" whileInView={{ y: [0, -12, 0] }} initial={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
          <span className="timeline-dot" aria-hidden="true" />
          <motion.div className="exp-card" whileTap={{ scale: 0.98 }}>
            <div className="exp-head">
              <div>
                <h3>{internship.role}</h3>
                <p className="exp-org">{internship.org}</p>
              </div>
              <span className="date-pill">
                <Briefcase size={14} /> {internship.duration}
              </span>
            </div>
            <ul className="check-list">
              {internship.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </Section>
  );
}

/* ---------- Achievements ---------- */
function Achievements() {
  const icons = { trophy: <Trophy size={22} />, rocket: <Rocket size={22} /> };
  return (
    <Section id="achievements" title="Achievements" intro="Recognition and collaboration.">
      <motion.div className="ach-grid">
        {achievements.map((a) => (
          <motion.article
            className="ach-card"
            key={a.title}
            whileInView={{ y: [0, -12, 0] }}
            initial={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 * achievements.indexOf(a), ease: "easeOut" }}
            whileHover={{ y: -4 }}
          >
            <div className="ach-icon">{icons[a.icon]}</div>
            <p className="ach-label">{a.label}</p>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  );
}

/* ---------- Certifications ---------- */
function Certifications() {
  return (
    <Section id="certifications" title="Certifications" intro="Continuous learning." alt>
      <motion.div className="cert-grid">
        {certifications.map((c) => (
          <motion.div
            className="cert-card"
            key={c.title}
            whileInView={{ y: [0, -12, 0] }}
            initial={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.1 * certifications.indexOf(c), ease: "easeOut" }}
            whileHover={{ y: -4 }}
          >
            <Award size={22} className="cert-icon" />
            <div>
              <h3>{c.title}</h3>
              <p>{c.issuer}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ---------- Education ---------- */
function Education() {
  return (
    <Section id="education" title="Education" intro="Academic background.">
      <motion.div className="timeline">
        {education.map((e) => (
          <motion.div
            className="timeline-item"
            key={e.degree}
            whileInView={{ y: [0, -12, 0] }}
            initial={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.12 * education.indexOf(e), ease: "easeOut" }}
          >
            <span className="timeline-dot" aria-hidden="true" />
            <motion.div className="edu-card" whileTap={{ scale: 0.98 }}>
              <h3>{e.degree}</h3>
              <p className="edu-school">{e.school}</p>
              <div className="edu-meta">
                <span>{e.detail}</span>
                {e.when && <span>{e.when}</span>}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  return (
    <Section id="contact" title="Get in touch" intro="Open to software engineering opportunities and conversations." alt>
      <div className="contact-grid">
        <motion.ul className="contact-list" whileInView={{ y: [0, -12, 0] }} initial={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6 }}>
          <li>
            <Mail size={18} /> <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <Phone size={18} /> <a href={`tel:${profile.phoneHref}`}>{profile.phone}</a>
          </li>
          <li>
            <MapPin size={18} /> <span>{profile.location}</span>
          </li>
          <li>
            <LinkedInIcon />
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.95 }}>
              LinkedIn <ArrowUpRight size={14} />
            </a>
          </li>
          <li>
            <GitHubIcon />
            <a href={profile.github} target="_blank" rel="noopener noreferrer" whileTap={{ scale: 0.95 }}>
              GitHub <ArrowUpRight size={14} />
            </a>
          </li>
        </motion.ul>
        <motion.form className="contact-form" onSubmit={onSubmit} whileInView={{ y: [0, -12, 0] }} initial={{ opacity: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay: 0.15 }}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" type="text" required value={form.name} onChange={onChange} />
          <label htmlFor="email">Your email</label>
          <input id="email" name="email" type="email" required value={form.email} onChange={onChange} />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required value={form.message} onChange={onChange} />
          <button type="submit" className="btn btn-primary" whileTap={{ scale: 0.95 }}>
            Compose email
          </button>
          <p className="form-note">This opens your email app with the message pre-filled.</p>
        </motion.form>
      </div>
    </Section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <motion.footer className="footer" whileInView={{ y: [0, -12, 0] }} initial={{ opacity: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6 }}>
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-sub">Aspiring Software Engineer</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} whileTap={{ scale: 0.95 }}>
              {label}
            </a>
          ))}
        </nav>
        <div className="footer-social">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" whileTap={{ scale: 0.92 }}>
            <LinkedInIcon />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" whileTap={{ scale: 0.92 }}>
            <GitHubIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" whileTap={{ scale: 0.92 }}>
            <Mail size={18} />
          </a>
        </div>
      </div>
      <p className="copyright">
        &copy; {CURRENT_YEAR} {profile.name}. All rights reserved.
      </p>
    </motion.footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <CursorSparkle />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
