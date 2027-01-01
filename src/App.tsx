import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Code2, Github, Globe2, Layers3, Menu, Moon, Sparkles, Sun, Terminal, X } from "lucide-react";
import { useState } from "react";

const projects = [
  { number: "01", name: "7-MAKTAB", type: "Education platform", description: "Maktab uchun zamonaviy raqamli platforma: yangiliklar, boshqaruv va maktab hayotini yagona joyda jamlash.", tags: ["React", "Supabase", "Cloudflare"], href: "https://maktab-tizim.bekruz219.workers.dev/", tone: "blue" },
  { number: "02", name: "ITEX EDU", type: "Learning ecosystem", description: "Ta’lim jarayonlarini raqamlashtirishga yo‘naltirilgan web loyiha.", tags: ["React", "Web", "Education"], href: "https://itex-edu.uz/", tone: "violet" },
  { number: "03", name: "OVOZ", type: "Technology concept", description: "O‘zbek tiliga ustuvorlik beradigan, mahalliy foydalanuvchilar uchun yaratilayotgan texnologik loyiha.", tags: ["Product", "Uzbek-first", "AI"], href: "https://github.com/bekruzbek-dev/OVOZ", tone: "cyan" },
];

const skills = ["React", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS", "Supabase", "Git & GitHub", "Cloudflare"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);\n  const [lightMode, setLightMode] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={lightMode ? "site-shell theme-light" : "site-shell"}>
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">E<span>.</span></span><span>ERALIYEV <b>TECH</b></span></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>Men haqimda</a><a href="#stack" onClick={closeMenu}>Texnologiyalar</a><a href="#projects" onClick={closeMenu}>Loyihalar</a>
          <button className="theme-toggle" type="button" aria-label={lightMode ? "Qorong‘i rejimga o‘tish" : "Yorug‘ rejimga o‘tish"} onClick={() => setLightMode(!lightMode)}>{lightMode ? <Moon size={16} /> : <Sun size={16} />}<span>{lightMode ? "Dark" : "Light"}</span></button><a className="nav-contact" href="#contact" onClick={closeMenu}>Bog‘lanish <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="eyebrow"><span className="status-dot" /> MUSTAQIL DASTURCHI · UZBEKISTAN</div>
            <h1>G‘oyalarni<br /><span className="gradient-text">raqamli tajribaga</span><br />aylantiraman<span className="period">.</span></h1>
            <p className="hero-description">Men Behruzbek — zamonaviy va qulay web mahsulotlar yaratishga qiziqadigan Full-stack Developer.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Loyihalarni ko‘rish <ArrowUpRight size={17} /></a><a className="button button-ghost" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a></div>
            <div className="hero-meta"><span><i /> React ekotizimi</span><span><i /> Full-stack yo‘nalishi</span><span><i /> Doimiy o‘rganish</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
            <div className="visual-grid" /><div className="orbit orbit-a" /><div className="orbit orbit-b" />
            <div className="code-window"><div className="window-bar"><div className="window-dots"><i /><i /><i /></div><span>developer.tsx</span><Terminal size={14} /></div>
              <div className="code-content"><div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div><div><span className="line-no">02</span> &nbsp; name: <span className="code-green">"Behruzbek"</span>,</div><div><span className="line-no">03</span> &nbsp; role: <span className="code-green">"Full-stack"</span>,</div><div><span className="line-no">04</span> &nbsp; focus: <span className="code-green">"Web products"</span>,</div><div><span className="line-no">05</span> &nbsp; passion: <span className="code-green">"Building"</span></div><div><span className="line-no">06</span>{'}'};</div><div className="code-cursor">▍</div></div>
              <div className="window-footer"><span><span className="tiny-green" /> Ready to build</span><span>UTF-8 · TypeScript</span></div>
            </div>
            <div className="floating-chip chip-top"><Code2 size={16} /> Clean code</div><div className="floating-chip chip-bottom"><Sparkles size={16} /> Creative ideas</div>
          </motion.div>
          <a href="#about" className="scroll-cue"><span /> PASTGA O‘TISH <ArrowDownRight size={14} /></a>
        </section>

        <section className="intro section-wrap" id="about"><div className="section-kicker">01 / MEN HAQIMDA</div><div className="intro-layout"><h2>Texnologiya —<br />imkoniyatlar <span className="muted-text">maydoni.</span></h2><div className="intro-text"><p>Har bir loyiha ortida muammoni tushunish, sodda yechim topish va foydalanuvchiga yoqimli tajriba yaratish turadi. Men aynan shu jarayonni yaxshi ko‘raman.</p><p>Frontend va backend texnologiyalarini birlashtirib, g‘oyadan ishlaydigan mahsulotgacha bo‘lgan yo‘lni bosib o‘taman.</p><a className="text-link" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">GitHub profilim <ArrowUpRight size={15} /></a></div></div></section>

        <section className="stack-section" id="stack"><div className="section-wrap"><div className="section-kicker">02 / TEXNOLOGIYALAR</div><div className="stack-heading"><h2>Asboblarim<span className="period">.</span></h2><p>G‘oyalarni real mahsulotga aylantirishda foydalanadigan texnologiyalar.</p></div><div className="skill-grid">{skills.map((skill, i) => <motion.div className="skill-card" key={skill} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .045 }}><span className="skill-index">0{i + 1}</span><span>{skill}</span><ArrowUpRight size={15} /></motion.div>)}</div></div></section>

        <section className="projects section-wrap" id="projects"><div className="section-kicker">03 / TANLANGAN ISHLAR</div><div className="projects-heading"><h2>Amaliy <span className="gradient-text">loyihalar.</span></h2><span className="project-count">03 — SELECTED PROJECTS</span></div><div className="project-list">{projects.map((project, i) => <motion.article className="project-card" key={project.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className={'project-art ' + project.tone}><div className="art-orb" /><div className="art-symbol">{i === 0 ? <Layers3 /> : i === 1 ? <Globe2 /> : <Sparkles />}</div><span className="art-number">{project.number}</span></div><div className="project-info"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href={project.href} target="_blank" rel="noreferrer" className="project-link">Loyihani ko‘rish <ArrowUpRight size={16} /></a></div></motion.article>)}</div></section>

        <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="section-kicker">04 / ALOQA</div><div className="contact-content"><div><h2>Birgalikda nimadir<br /><span className="gradient-text">ajoyib yaratamiz.</span></h2><p>Yangi g‘oya yoki loyiha bormi? Men bilan bog‘laning.</p></div><a className="contact-button" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer"><Github size={19} /> GitHub orqali bog‘lanish <ArrowUpRight size={18} /></a></div></div></section>
      </main>
      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">E<span>.</span></span><span>ERALIYEV <b>TECH</b></span></a><span>© {new Date().getFullYear()} ERALIYEV TECH. Barcha huquqlar himoyalangan.</span><a href="#home" className="back-top">YUQORIGA ↑</a></footer>
    </div>
  );
}
export default App;
