import { useEffect, useRef, useState, type FormEvent, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import PortfolioFeaturePack from "./PortfolioFeaturePack";
import { ArrowDownRight, ArrowUpRight, Code2, Github, Globe2, Layers3, Menu, Moon, Sparkles, Sun, Terminal, X, ExternalLink, GitFork, Star, Mail, Send, Phone, ChevronRight, Search, Download, Bot, Award, Monitor, Cpu, HardDrive, Laptop, Keyboard, MousePointer2 } from "lucide-react";

type Lang = "uz" | "en";
type Project = { number: string; name: string; type: string; description: string; detail: string; tags: string[]; href: string; tone: string };

const projects: Project[] = [
  {
    "number": "01",
    "name": "Raqamli Menyu Buyurtma Tizimi",
    "type": "Digital menu · Pages",
    "description": "Raqamli menyu va buyurtma berish tizimi.",
    "detail": "Raqamli menyu va buyurtma berish tizimi.",
    "tags": [
      "Digital Menu",
      "Ordering",
      "Cloudflare Pages"
    ],
    "href": "https://digital-menu-ordering-system.pages.dev/",
    "tone": "violet"
  },
  {
    "number": "02",
    "name": "Restoran Buyurtma Tizimi",
    "type": "Restaurant ordering · Pages",
    "description": "Restoran buyurtmalarini boshqarish uchun web tizim.",
    "detail": "Restoran buyurtmalarini boshqarish uchun web tizim.",
    "tags": [
      "Restaurant",
      "Ordering",
      "Cloudflare Pages"
    ],
    "href": "https://restaurant-ordering-system-dmj.pages.dev/",
    "tone": "cyan"
  },
  {
    "number": "03",
    "name": "McDonald’s Website",
    "type": "Restaurant website · Worker",
    "description": "Restoran uchun zamonaviy web-sayt konsepti.",
    "detail": "Restoran uchun zamonaviy web-sayt konsepti.",
    "tags": [
      "React",
      "Vite",
      "Cloudflare Workers"
    ],
    "href": "https://my-mcdonalds-website.bekruz219.workers.dev/",
    "tone": "blue"
  },
  {
    "number": "04",
    "name": "7-MAKTAB",
    "type": "Education platform · Worker",
    "description": "Maktab yangiliklari va boshqaruviga mo‘ljallangan raqamli platforma.",
    "detail": "Maktab yangiliklari va boshqaruviga mo‘ljallangan raqamli platforma.",
    "tags": [
      "React",
      "Supabase",
      "Cloudflare Workers"
    ],
    "href": "https://maktab-tizim.bekruz219.workers.dev/",
    "tone": "violet"
  },
  {
    "number": "05",
    "name": "OVOZ",
    "type": "Technology project · Worker",
    "description": "O‘zbek tiliga ustuvorlik beradigan texnologik loyiha.",
    "detail": "O‘zbek tiliga ustuvorlik beradigan texnologik loyiha.",
    "tags": [
      "Uzbek-first",
      "AI",
      "Cloudflare Workers"
    ],
    "href": "https://ovoz.bekruz219.workers.dev/",
    "tone": "cyan"
  }
];

const skills = ["React", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "Supabase", "Git & GitHub", "Cloudflare"];
const skillInfo: Record<string,string> = { React:"Reusable UI components.",TypeScript:"Typed and maintainable application code.",JavaScript:"Modern application logic.","HTML & CSS":"Accessible structure and responsive layouts.","Tailwind CSS":"Utility-first styling.",Supabase:"Database and backend services.","Git & GitHub":"Version control and collaboration.",Cloudflare:"Deployment and edge platform." };
const journey = [{year:"2024 — 2025",title:"Web development foundations",desc:"HTML, CSS, JavaScript va React asoslarini o‘rganish."},{year:"2025 — 2026",title:"Full-stack projects",desc:"Supabase, TypeScript va deploy jarayonlari bilan amaliy loyihalar."},{year:"2026 — NOW",title:"Building & improving",desc:"Portfolio va raqamli mahsulotlarni rivojlantirish."}];
const achievements = [{title:"7-MAKTAB",type:"Project milestone",desc:"Maktab uchun raqamli platforma ustida ishlash."},{title:"ITEX EDU",type:"Project milestone",desc:"Ta’limga yo‘naltirilgan web loyiha."},{title:"OVOZ",type:"Product concept",desc:"O‘zbek tiliga ustuvorlik beruvchi texnologik g‘oya."}];
const copy = {
  uz: {
    nav: ["Men haqimda", "Texnologiyalar", "Loyihalar", "Xizmatlar"], contact: "Bog‘lanish", eyebrow: "MUSTAQIL DASTURCHI · UZBEKISTAN",
    h1a: "G‘oyalarni", h1b: "raqamli tajribaga", h1c: "aylantiraman", hero: "Men Behruzbek — zamonaviy va qulay web mahsulotlar yaratishga qiziqadigan Full-stack Developer.",
    projects: "Loyihalarni ko‘rish", aboutK: "01 / MEN HAQIMDA", aboutH: "Texnologiya —", aboutMuted: "imkoniyatlar maydoni.",
    aboutP1: "Har bir loyiha ortida muammoni tushunish, sodda yechim topish va foydalanuvchiga yoqimli tajriba yaratish turadi. Men aynan shu jarayonni yaxshi ko‘raman.",
    aboutP2: "Frontend va backend texnologiyalarini birlashtirib, g‘oyadan ishlaydigan mahsulotgacha bo‘lgan yo‘lni bosib o‘taman.",
    stackK: "02 / TEXNOLOGIYALAR", stackH: "Asboblarim.", stackP: "G‘oyalarni real mahsulotga aylantirishda foydalanadigan texnologiyalar.",
    workK: "03 / TANLANGAN ISHLAR", workH: "Amaliy loyihalar.", view: "Loyihani ko‘rish", details: "Batafsil", close: "Yopish",
    githubK: "GITHUB / OCHIQ MA’LUMOTLAR", githubH: "Kodlarim faoliyati.", repos: "Ochiq repository", followers: "Obunachilar", stars: "Yulduzlar", forks: "Forklar", loading: "GitHub ma’lumotlari yuklanmoqda…", unavailable: "GitHub statistikasi hozircha yuklanmadi.",
    terminalK: "INTERACTIVE TERMINAL", terminalH: "Terminal bilan tanishing.", terminalHint: "Buyruq kiriting: help, about, projects, skills, contact, clear", terminalPlaceholder: "buyruq yozing…", run: "Yuborish",
    contactK: "04 / ALOQA", contactH: "Birgalikda nimadir", contactGradient: "ajoyib yaratamiz.", contactP: "Yangi g‘oya yoki loyiha bormi? Men bilan bog‘laning.",
    name: "Ismingiz", email: "Email manzilingiz", message: "Xabaringiz", send: "Email orqali yuborish", formNote: "Yuborish tugmasi email dasturingizda tayyor xabarni ochadi.",
    journey: "Doimiy o‘rganish va amaliy loyihalar orqali rivojlanaman.", footer: "Barcha huquqlar himoyalangan.", back: "YUQORIGA", ready: "Ready to build"
  },
  en: {
    nav: ["About", "Tech stack", "Projects", "Services"], contact: "Contact", eyebrow: "INDEPENDENT DEVELOPER · UZBEKISTAN",
    h1a: "Turning ideas", h1b: "into digital", h1c: "experiences", hero: "I'm Behruzbek — a Full-stack Developer interested in building modern, useful web products.",
    projects: "Explore projects", aboutK: "01 / ABOUT ME", aboutH: "Technology is", aboutMuted: "a field of possibilities.",
    aboutP1: "Behind every project is the work of understanding a problem, finding a simple solution, and creating a pleasant user experience. That's the process I enjoy.",
    aboutP2: "I combine frontend and backend technologies to take ideas toward working products.",
    stackK: "02 / TECHNOLOGIES", stackH: "My toolkit.", stackP: "Technologies I use to turn ideas into real products.",
    workK: "03 / SELECTED WORK", workH: "Featured projects.", view: "Visit project", details: "Case study", close: "Close",
    githubK: "GITHUB / PUBLIC DATA", githubH: "My code activity.", repos: "Public repositories", followers: "Followers", stars: "Stars", forks: "Forks", loading: "Loading GitHub data…", unavailable: "GitHub statistics are temporarily unavailable.",
    terminalK: "INTERACTIVE TERMINAL", terminalH: "Explore the terminal.", terminalHint: "Try: help, about, projects, skills, contact, clear", terminalPlaceholder: "type a command…", run: "Run",
    contactK: "04 / CONTACT", contactH: "Let's build something", contactGradient: "great together.", contactP: "Have an idea or a project? Get in touch.",
    name: "Your name", email: "Your email", message: "Your message", send: "Send via email", formNote: "The button opens a prepared message in your email app.",
    journey: "Growing through continuous learning and practical projects.", footer: "All rights reserved.", back: "BACK TO TOP", ready: "Ready to build"
  }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [lang, setLang] = useState<Lang>("uz");
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLines, setTerminalLines] = useState<string[]>(["ERALIYEV TECH terminal v1.0", "Type 'help' to see available commands."]);
  const [stats, setStats] = useState<{ repos: number; followers: number; stars: number; forks: number } | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [selectedSkill, setSelectedSkill] = useState("React");
  const [projectFilter, setProjectFilter] = useState("All");
  const [projectSearch, setProjectSearch] = useState("");
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [assistantQuestion, setAssistantQuestion] = useState("");
  const [assistantReply, setAssistantReply] = useState("Salom! Men ERALIYEV TECH yordamchisiman. Loyihalar, texnologiyalar yoki bog‘lanish haqida so‘rashingiz mumkin.");
  const visualRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const t = copy[lang];
  const closeMenu = () => setMenuOpen(false);
  const categories = ["All", ...Array.from(new Set(projects.flatMap(project => project.tags)))];
  const visibleProjects = projects.filter(project => (projectFilter === "All" || project.tags.includes(projectFilter)) && (project.name + " " + project.description + " " + project.tags.join(" ")).toLowerCase().includes(projectSearch.toLowerCase()));
  const askAssistant = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); const q = assistantQuestion.toLowerCase(); const answer = q.includes("project") || q.includes("loyiha") ? "Portfolio loyihalari: 7-MAKTAB, ITEX EDU va OVOZ. Case Study tugmasini oching." : q.includes("skill") || q.includes("texnolog") ? "Asosiy texnologiyalar: React, TypeScript, JavaScript, Tailwind CSS, Supabase va Cloudflare." : q.includes("contact") || q.includes("aloqa") ? "Bog‘lanish bo‘limidagi formadan yoki github.com/bekruzbek-dev orqali yozing." : "Men portfolio, loyihalar, texnologiyalar va bog‘lanish haqida ma’lumot bera olaman."; setAssistantReply(answer); setAssistantQuestion(""); };

  useEffect(() => {
    const controller = new AbortController();
    async function loadGithub() {
      try {
        const [profileRes, reposRes] = await Promise.all([
          fetch("https://api.github.com/users/bekruzbek-dev", { signal: controller.signal }),
          fetch("https://api.github.com/users/bekruzbek-dev/repos?per_page=100&type=owner", { signal: controller.signal })
        ]);
        if (!profileRes.ok || !reposRes.ok) throw new Error("GitHub API unavailable");
        const profile = await profileRes.json() as { public_repos: number; followers: number };
        const repos = await reposRes.json() as Array<{ stargazers_count: number; forks_count: number }>;
        setStats({ repos: profile.public_repos, followers: profile.followers, stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0), forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0) });
      } catch {
        if (!controller.signal.aborted) setStats(null);
      } finally {
        if (!controller.signal.aborted) setStatsLoading(false);
      }
    }
    void loadGithub();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const move = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, []);

  useEffect(() => {
    if (!activeProject) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setActiveProject(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeProject]);

  const handleHeroMove = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || window.matchMedia("(max-width: 760px)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    event.currentTarget.style.setProperty("--tilt-x", String(-y * 9) + "deg");
    event.currentTarget.style.setProperty("--tilt-y", String(x * 12) + "deg");
    event.currentTarget.style.setProperty("--glow-x", String((x + .5) * 100) + "%");
    event.currentTarget.style.setProperty("--glow-y", String((y + .5) * 100) + "%");
  };
  const resetHero = (event: React.MouseEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  const runCommand = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const command = terminalInput.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") setTerminalLines([]);
    else {
      const responses: Record<string, string> = {
        help: "Commands: help · about · projects · skills · contact · clear",
        about: "Behruzbek Eraliyev — Full-stack Developer from Uzbekistan.",
        projects: "Projects: 7-MAKTAB · ITEX EDU · OVOZ. Open the Projects section for details.",
        skills: "React · TypeScript · JavaScript · Tailwind CSS · Supabase · Cloudflare",
        contact: "Use the contact form below or visit github.com/bekruzbek-dev",
      };
      setTerminalLines(lines => [...lines, "> " + command, responses[command] ?? "Command not found. Type 'help' to see available commands."]);
    }
    setTerminalInput("");
  };

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent("ERALIYEV TECH — Portfolio contact");
    const body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
    window.location.href = "mailto:?subject=" + subject + "&body=" + body;
  };

  return (
    <div className={lightMode ? "site-shell theme-light" : "site-shell"}>
      <div className="scroll-progress" style={{ width: scrollProgress + "%" }} />
      <div className="custom-cursor" style={{ left: cursor.x, top: cursor.y } as CSSProperties} />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">E<span>.</span></span><span>ERALIYEV <b>TECH</b></span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>{t.nav[0]}</a><a href="#stack" onClick={closeMenu}>{t.nav[1]}</a><a href="#projects" onClick={closeMenu}>{t.nav[2]}</a><a href="#services" onClick={closeMenu}>{t.nav[3]}</a>
          <button className="language-toggle" type="button" onClick={() => setLang(lang === "uz" ? "en" : "uz")} aria-label="Change language"><Globe2 size={15} /> {lang.toUpperCase()}</button>
          <button className="theme-toggle" type="button" aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"} onClick={() => setLightMode(!lightMode)}>{lightMode ? <Moon size={16} /> : <Sun size={16} />}<span>{lightMode ? "Dark" : "Light"}</span></button>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>{t.contact} <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="eyebrow"><span className="status-dot" /> {t.eyebrow}</div>
            <h1>{t.h1a}<br /><span className="gradient-text">{t.h1b}</span><br />{t.h1c}<span className="period">.</span></h1>
            <p className="hero-description">{t.hero}</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">{t.projects} <ArrowUpRight size={17} /></a><a className="button button-ghost" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div>
            <div className="hero-meta"><span><i /> React ecosystem</span><span><i /> Full-stack path</span><span><i /> Always learning</span></div>
          </motion.div>
          <motion.div ref={visualRef} className="hero-visual" onMouseMove={handleHeroMove} onMouseLeave={resetHero} initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="visual-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="hero-core"><div className="hero-core-ring ring-one" /><div className="hero-core-ring ring-two" /><div className="hero-core-center"><Code2 size={48} /><span>BUILD / CREATE</span></div></div>
            <div className="code-window"><div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>developer.tsx</span><Terminal size={14} /></div>
              <div className="code-content"><div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}</div><div><span className="line-no">02</span> &nbsp; name: <span className="code-green">"Behruzbek"</span>,</div><div><span className="line-no">03</span> &nbsp; role: <span className="code-green">"Full-stack"</span>,</div><div><span className="line-no">04</span> &nbsp; focus: <span className="code-green">"Web products"</span>,</div><div><span className="line-no">05</span> &nbsp; passion: <span className="code-green">"Building"</span></div><div><span className="line-no">06</span>{"}"};</div><div className="code-cursor">▍</div></div>
              <div className="window-footer"><span><span className="tiny-green" /> {t.ready}</span><span>UTF-8 · TypeScript</span></div>
            </div>
            <div className="floating-chip chip-top"><Code2 size={16} /> Clean code</div><div className="floating-chip chip-bottom"><Sparkles size={16} /> Creative ideas</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span /> SCROLL DOWN <ArrowDownRight size={14} /></a>
        </section>

        <motion.section className="intro section-wrap reveal-section" id="about" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .6 }}>
          <div className="section-kicker">{t.aboutK}</div><div className="intro-layout"><h2>{t.aboutH}<br /><span className="muted-text">{t.aboutMuted}</span></h2><div className="intro-text"><p>{t.aboutP1}</p><p>{t.aboutP2}</p><a className="text-link" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={15} /></a></div></div>
        </motion.section>

        <section className="stack-section reveal-section" id="stack"><div className="section-wrap"><div className="section-kicker">{t.stackK}</div><div className="stack-heading"><h2>{t.stackH}</h2><p>{t.stackP}</p></div><div className="skill-grid">{skills.map((skill, i) => <motion.button type="button" className={selectedSkill === skill ? "skill-card skill-selected" : "skill-card"} key={skill} onClick={() => setSelectedSkill(skill)} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .045 }}><span className="skill-index">0{i + 1}</span><span>{skill}</span><ArrowUpRight size={15} /></motion.button>)}</div><div className="skill-detail"><strong>{selectedSkill}</strong><span>{skillInfo[selectedSkill]}</span></div></div></section>


        <section className="services-section reveal-section" id="services">
          <div className="section-wrap">
            <div className="section-kicker">04 / SERVICES & PRICING</div>
            <div className="stack-heading">
              <div><h2>{lang === "uz" ? "Xizmatlarim va narxlar." : "Services & pricing."}</h2><p>{lang === "uz" ? "Quyidagi narxlar boshlang‘ich paketlar uchun. Loyiha tafsilotlariga qarab yakuniy narx kelishiladi." : "Prices shown are for starter packages. Final pricing depends on project requirements."}</p></div>
            </div>
            <div className="services-grid">
              <article className="service-card">
                <div className="service-icon"><Bot /></div><span className="service-number">01 / TELEGRAM</span>
                <h3>{lang === "uz" ? "Telegram bot yaratish" : "Telegram bot development"}</h3>
                <p>{lang === "uz" ? "Buyurtma, murojaat, bron, avtomatik xabarlar va oddiy admin boshqaruvi." : "Orders, enquiries, bookings, automated messages and basic admin controls."}</p>
                <strong className="service-price">{lang === "uz" ? "300 000 so‘mdan" : "From UZS 300,000"}</strong><small>{lang === "uz" ? "Oddiy bot paketi" : "Basic bot package"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card service-featured">
                <div className="service-icon"><Globe2 /></div><span className="service-number">02 / CAFE & RESTAURANT</span>
                <h3>{lang === "uz" ? "Kafe va restoran sayti" : "Cafe & restaurant website"}</h3>
                <p>{lang === "uz" ? "Raqamli menyu, taomlar, ish vaqti, manzil, aloqa va buyurtma." : "Digital menu, dishes, opening hours, location, contact and ordering."}</p>
                <strong className="service-price">{lang === "uz" ? "500 000 so‘mdan" : "From UZS 500,000"}</strong><small>{lang === "uz" ? "Mobilga mos sayt" : "Mobile-friendly website"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Layers3 /></div><span className="service-number">03 / E-COMMERCE</span>
                <h3>{lang === "uz" ? "Internet do‘kon" : "Online store"}</h3>
                <p>{lang === "uz" ? "Mahsulot katalogi, qidiruv, savatcha va buyurtma formasi." : "Product catalogue, search, shopping cart and order form."}</p>
                <strong className="service-price">{lang === "uz" ? "1 000 000 so‘mdan" : "From UZS 1,000,000"}</strong><small>{lang === "uz" ? "Boshlang‘ich do‘kon paketi" : "Starter store package"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Code2 /></div><span className="service-number">04 / LANDING PAGE</span>
                <h3>{lang === "uz" ? "Landing page" : "Landing page"}</h3>
                <p>{lang === "uz" ? "Bitta mahsulot, xizmat yoki tadbir uchun reklama va tanishtiruv sahifasi." : "A promotional page for one product, service or event."}</p>
                <strong className="service-price">{lang === "uz" ? "350 000 so‘mdan" : "From UZS 350,000"}</strong><small>{lang === "uz" ? "Bir sahifali sayt" : "Single-page website"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Monitor /></div><span className="service-number">05 / BUSINESS WEBSITE</span>
                <h3>{lang === "uz" ? "Kompaniya sayti" : "Business website"}</h3>
                <p>{lang === "uz" ? "Kompaniya haqida, xizmatlar, jamoa, portfolio va aloqa sahifalari." : "About, services, team, portfolio and contact pages."}</p>
                <strong className="service-price">{lang === "uz" ? "700 000 so‘mdan" : "From UZS 700,000"}</strong><small>{lang === "uz" ? "Ko‘p sahifali sayt" : "Multi-page website"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Laptop /></div><span className="service-number">06 / PORTFOLIO</span>
                <h3>{lang === "uz" ? "Shaxsiy portfolio sayti" : "Personal portfolio website"}</h3>
                <p>{lang === "uz" ? "Mutaxassis yoki ijodkor uchun ishlar, tajriba va aloqa sahifasi." : "A personal showcase for work, experience and contact details."}</p>
                <strong className="service-price">{lang === "uz" ? "300 000 so‘mdan" : "From UZS 300,000"}</strong><small>{lang === "uz" ? "Portfolio boshlang‘ich paketi" : "Starter portfolio package"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Layers3 /></div><span className="service-number">07 / ADMIN PANEL</span>
                <h3>{lang === "uz" ? "Admin panel va boshqaruv" : "Admin panel & dashboard"}</h3>
                <p>{lang === "uz" ? "Ma’lumotlarni ko‘rish, qo‘shish, tahrirlash va boshqarish interfeysi." : "An interface to view, add, edit and manage business data."}</p>
                <strong className="service-price">{lang === "uz" ? "900 000 so‘mdan" : "From UZS 900,000"}</strong><small>{lang === "uz" ? "Vazifaga qarab" : "Depending on scope"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Sparkles /></div><span className="service-number">08 / REDESIGN</span>
                <h3>{lang === "uz" ? "Sayt dizaynini yangilash" : "Website redesign"}</h3>
                <p>{lang === "uz" ? "Mavjud sayt ko‘rinishini zamonaviylashtirish va mobilga moslash." : "Modernize an existing website and improve mobile layout."}</p>
                <strong className="service-price">{lang === "uz" ? "250 000 so‘mdan" : "From UZS 250,000"}</strong><small>{lang === "uz" ? "Kichik dizayn yangilash" : "Small design refresh"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
              <article className="service-card">
                <div className="service-icon"><Search /></div><span className="service-number">09 / WEBSITE CARE</span>
                <h3>{lang === "uz" ? "Saytni sozlash va texnik yordam" : "Website setup & support"}</h3>
                <p>{lang === "uz" ? "Matn va rasmlarni yangilash, kichik xatolarni tuzatish va joylashtirishga ko‘mak." : "Content updates, small fixes and help with deployment."}</p>
                <strong className="service-price">{lang === "uz" ? "150 000 so‘mdan" : "From UZS 150,000"}</strong><small>{lang === "uz" ? "Kichik ishlar uchun" : "For small tasks"}</small>
              <a className="service-order" href="#contact">{lang === "uz" ? "Buyurtma berish" : "Order now"} <ArrowUpRight size={15}/></a></article>
            </div>
            <p className="services-note">{lang === "uz" ? "* Narxlar boshlang‘ich taxminiy qiymat. To‘lov tizimi, domen, hosting, server, kontent tayyorlash va murakkab integratsiyalar alohida hisoblanishi mumkin. Yakuniy narx ish hajmi kelishilgach belgilanadi." : "* Prices are starting estimates. Payment systems, domain, hosting, server, content production and advanced integrations may cost extra. Final pricing is agreed after scoping."}</p>
            <a className="button button-primary services-cta" href="#contact">{lang === "uz" ? "Buyurtma berish / Bog‘lanish" : "Request a project"} <ArrowUpRight size={17}/></a>
          </div>
        </section>

        <section className="setup-section reveal-section" id="setup">
          <div className="section-wrap">
            <div className="section-kicker">03 / MY DEVELOPER SETUP</div>
            <div className="setup-heading">
              <div><h2>{lang === "uz" ? "Ish stolim." : "My workspace."}</h2><p>{lang === "uz" ? "G‘oyalarni kodga aylantiradigan kundalik ish muhitim." : "The workspace where I turn ideas into code."}</p></div>
              <span className="setup-live"><i /> PERSONAL WORKSTATION</span>
            </div>
            <div className="setup-layout">
              <motion.div className="setup-scene" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.65}}>
                <div className="setup-scene-glow" />
                <div className="setup-monitor"><div className="setup-monitor-screen"><div className="setup-editor-top"><i/><i/><i/><span>workspace.tsx</span></div><div className="setup-editor-code"><b>const</b> developer = {"{"}<br/><span>  name:</span> <em>"Behruzbek"</em>,<br/><span>  role:</span> <em>"Full-stack"</em>,<br/><span>  focus:</span> <em>"Build & create"</em><br/>{"}"};<div className="setup-editor-glow" /></div></div><div className="setup-monitor-neck"/><div className="setup-monitor-base"/></div>
                <div className="setup-pc"><div className="setup-pc-glass"><div className="setup-fan fan-one"/><div className="setup-fan fan-two"/><div className="setup-pc-line"/></div><div className="setup-pc-front"><i/><i/><i/></div></div>
                <div className="setup-desk"><div className="setup-keyboard"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div><div className="setup-mouse"/></div>
                <div className="setup-scene-caption"><span>FIG. 01</span><span>BUILD · TEST · DEPLOY</span><span>UZ / 2027</span></div>
              </motion.div>
              <div className="setup-specs">
                <div className="setup-spec"><span className="setup-spec-icon"><Laptop/></span><div><small>DEVICE</small><strong>Acer Aspire E5-573G</strong><p>{lang === "uz" ? "Asosiy noutbuk" : "Primary laptop"}</p></div></div>
                <div className="setup-spec"><span className="setup-spec-icon"><Cpu/></span><div><small>PROCESSOR</small><strong>Intel Core i3-5005U</strong><p>2.00 GHz · 5th Generation</p></div></div>
                <div className="setup-spec"><span className="setup-spec-icon"><Monitor/></span><div><small>OPERATING SYSTEM</small><strong>Windows 11 Pro</strong><p>{lang === "uz" ? "64-bit operatsion tizim" : "64-bit operating system"}</p></div></div>
                <div className="setup-spec"><span className="setup-spec-icon"><HardDrive/></span><div><small>STORAGE</small><strong>KingFast SSD</strong><p>{lang === "uz" ? "SSD xotira" : "Solid-state storage"}</p></div></div>
                <div className="setup-tools"><span><Keyboard/> GIT & GITHUB</span><span><Code2/> NODE.JS</span><span><Terminal/> PYTHON</span><span><MousePointer2/> ANDROID STUDIO</span></div>
                <p className="setup-note">{lang === "uz" ? "Bu — real foydalanayotgan qurilmam. Ko‘rinish konseptual 3D CSS illustratsiya; texnik ma’lumotlar bezak uchun o‘zgartirilmagan." : "This is my actual device. The workstation artwork is a conceptual CSS illustration; hardware details are kept factual."}</p>
              </div>
            </div>
          </div>
        </section>

        <PortfolioFeaturePack />

        <section className="projects section-wrap reveal-section" id="projects"><div className="section-kicker">{t.workK}</div><div className="projects-heading"><h2>{t.workH}</h2><span className="project-count">{visibleProjects.length} — PROJECTS</span></div><div className="project-dashboard"><label className="project-search"><Search size={15}/><input value={projectSearch} onChange={event=>setProjectSearch(event.target.value)} placeholder="Search projects..." aria-label="Search projects"/></label><div className="project-filters">{categories.map(category=><button type="button" key={category} className={projectFilter===category?"filter-active":""} onClick={()=>setProjectFilter(category)}>{category}</button>)}</div></div><div className="project-list">{visibleProjects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className={"project-art " + project.tone}><div className="art-orb" /><div className="art-symbol">{i === 0 ? <Layers3 /> : i === 1 ? <Globe2 /> : <Sparkles />}</div><span className="art-number">{project.number}</span></div><div className="project-info"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button type="button" className="project-link" onClick={() => setActiveProject(project)}>{t.details} <ChevronRight size={16} /></button></div></motion.article>)}</div></section>

        <section className="journey-section reveal-section"><div className="section-wrap"><div className="section-kicker">05 / DEVELOPER JOURNEY</div><div className="stack-heading"><h2>Learning by building.</h2><p>{t.journey}</p></div><div className="journey-list">{journey.map((item,index)=><motion.article key={item.year} className="journey-item" initial={{opacity:0,x:-18}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:index*.1}}><span className="journey-year">{item.year}</span><div><h3>{item.title}</h3><p>{item.desc}</p></div></motion.article>)}</div></div></section>
        <section className="achievements-section reveal-section"><div className="section-wrap"><div className="section-kicker">06 / ACHIEVEMENTS</div><div className="stack-heading"><h2>Milestones & work.</h2><p>Project milestones — no unverified certificates listed.</p></div><div className="achievement-grid">{achievements.map(item=><article className="achievement-card" key={item.title}><Award/><span>{item.type}</span><h3>{item.title}</h3><p>{item.desc}</p></article>)}</div><a className="button button-ghost cv-link" href="/cv.html" target="_blank" rel="noreferrer"><Download size={16}/> View / print professional CV</a></div></section>
        <section className="github-section contribution-section reveal-section"><div className="section-wrap"><div className="section-kicker">GITHUB / CONTRIBUTIONS</div><div className="stack-heading"><h2>Consistency in code.</h2><a className="text-link" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">Open GitHub <ExternalLink size={14}/></a></div><div className="contribution-frame"><img src="https://ghchart.rshah.org/61e6d0/bekruzbek-dev" alt="GitHub contribution activity chart for bekruzbek-dev" loading="lazy"/><p>Contribution calendar · Live image from public GitHub activity</p></div></div></section>
        <section className="github-section reveal-section"><div className="section-wrap"><div className="section-kicker">{t.githubK}</div><div className="stack-heading"><h2>{t.githubH}</h2><a className="text-link" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">GitHub <ExternalLink size={14} /></a></div>{statsLoading ? <p className="stats-note">{t.loading}</p> : stats ? <div className="stats-grid"><div className="stat-card"><Code2 /><strong>{stats.repos}</strong><span>{t.repos}</span></div><div className="stat-card"><Github /><strong>{stats.followers}</strong><span>{t.followers}</span></div><div className="stat-card"><Star /><strong>{stats.stars}</strong><span>{t.stars}</span></div><div className="stat-card"><GitFork /><strong>{stats.forks}</strong><span>{t.forks}</span></div></div> : <p className="stats-note">{t.unavailable} <a href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">GitHub ↗</a></p>}</div></section>

        <section className="terminal-section reveal-section"><div className="section-wrap"><div className="section-kicker">{t.terminalK}</div><div className="stack-heading"><h2>{t.terminalH}</h2><p>{t.terminalHint}</p></div><div className="terminal-panel"><div className="terminal-top"><span><i /> <i /> <i /></span><b>behruzbek@eraliyev-tech:~</b><Terminal size={15} /></div><div className="terminal-output" aria-live="polite">{terminalLines.map((line, index) => <div key={index} className={line.startsWith(">") ? "terminal-command" : ""}>{line}</div>)}</div><form className="terminal-form" onSubmit={runCommand}><label htmlFor="terminal-input">❯</label><input id="terminal-input" value={terminalInput} onChange={event => setTerminalInput(event.target.value)} placeholder={t.terminalPlaceholder} autoComplete="off" /><button type="submit">{t.run}</button></form></div></div></section>

        <section className="contact-section reveal-section" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">{t.contactK}</div><div className="contact-content"><div><h2>{t.contactH}<br /><span className="gradient-text">{t.contactGradient}</span></h2><p>{t.contactP}</p><div className="direct-contact"><a href="tel:+998971690807"><Phone size={16}/> +998 97 169 08 07</a><a href="https://t.me/Eraliyev_bk" target="_blank" rel="noreferrer"><Send size={16}/> @Eraliyev_bk</a></div></div><form className="contact-form" onSubmit={submitContact}><label>{t.name}<input name="name" required maxLength={80} /></label><label>{t.email}<input name="email" type="email" required maxLength={120} /></label><label>{t.message}<textarea name="message" required rows={4} maxLength={2000} /></label><button className="contact-button" type="submit"><Mail size={17} /> {t.send} <Send size={16} /></button><small>{t.formNote}</small></form></div></div></section>
      </main>
      <button type="button" className="assistant-launcher" aria-label="Open portfolio assistant" onClick={()=>setAssistantOpen(!assistantOpen)}><Bot size={20}/></button>{assistantOpen && <motion.aside className="assistant-panel" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}><div className="assistant-heading"><span><Bot size={17}/> Portfolio assistant</span><button type="button" onClick={()=>setAssistantOpen(false)} aria-label="Close assistant"><X size={16}/></button></div><p className="assistant-reply">{assistantReply}</p><form onSubmit={askAssistant}><input value={assistantQuestion} onChange={event=>setAssistantQuestion(event.target.value)} placeholder="Ask about projects, skills..." aria-label="Ask portfolio assistant"/><button type="submit" disabled={!assistantQuestion.trim()}><ArrowUpRight size={16}/></button></form><small>Portfolio FAQ assistant · no external AI service</small></motion.aside>}
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">E<span>.</span></span><span>ERALIYEV <b>TECH</b></span></a><span>© {new Date().getFullYear()} ERALIYEV TECH. {t.footer}</span><a href="#home" className="back-top">{t.back} ↑</a></footer>

      <AnimatePresence>{activeProject && <motion.div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setActiveProject(null); }} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.div className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title" initial={{ opacity: 0, y: 22, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{opacity:0,y:12,scale:.98}} transition={{duration:.22}}><button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label={t.close}><X /></button><div className={"project-art " + activeProject.tone}><div className="art-orb" /><div className="art-symbol"><Layers3 /></div></div><div className="project-type">{activeProject.type}</div><h2 id="case-title">{activeProject.name}</h2><p>{activeProject.detail}</p><div className="tag-row">{activeProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a className="button button-primary" href={activeProject.href} target="_blank" rel="noreferrer">{t.view} <ExternalLink size={16} /></a></motion.div></motion.div>}</AnimatePresence>
    </div>
  );
}
export default App;
