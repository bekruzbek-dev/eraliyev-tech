import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowUpRight, Check, Copy, ExternalLink, Globe2, Github, Layers3, Mail, MapPin, MonitorPlay, Search, X } from "lucide-react";

const featuredProjects = [
  { name: "7-MAKTAB", type: "Education platform", url: "https://maktab-tizim.bekruz219.workers.dev/", description: "Maktab uchun raqamli platforma." },
  { name: "ITEX EDU", type: "Learning ecosystem", url: "https://itex-edu.uz/", description: "Ta’limga yo‘naltirilgan web loyiha." },
  { name: "OVOZ", type: "Technology concept", url: "https://github.com/bekruzbek-dev/OVOZ", description: "Uzbek-first texnologik konsepsiya." }
];
const commands = [
  { label: "Men haqimda", detail: "About section", href: "#about", keys: "about profile" },
  { label: "Texnologiyalar", detail: "Tech stack", href: "#stack", keys: "skills stack technologies" },
  { label: "Ish stolim", detail: "Developer setup", href: "#setup", keys: "setup computer workstation" },
  { label: "Loyihalar", detail: "Project dashboard", href: "#projects", keys: "projects work" },
  { label: "GitHub statistikasi", detail: "Live developer dashboard", href: "#live-dashboard", keys: "github stats activity" },
  { label: "Aloqa", detail: "Smart contact center", href: "#smart-contact", keys: "contact message email" }
];

export default function PortfolioFeaturePack() {
  const [github, setGithub] = useState<{ repos: number; followers: number; stars: number; forks: number } | null>(null);
  const [selectedProject, setSelectedProject] = useState(featuredProjects[0]);
  const [previewEnabled, setPreviewEnabled] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);
  const [globeActive, setGlobeActive] = useState("UZBEKISTAN");

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch("https://api.github.com/users/bekruzbek-dev", { signal: controller.signal });
        if (!response.ok) throw new Error("GitHub unavailable");
        const profile = await response.json() as { public_repos: number; followers: number };
        const reposResponse = await fetch("https://api.github.com/users/bekruzbek-dev/repos?per_page=100&type=owner", { signal: controller.signal });
        if (!reposResponse.ok) throw new Error("Repositories unavailable");
        const repos = await reposResponse.json() as Array<{ stargazers_count: number; forks_count: number }>;
        setGithub({ repos: profile.public_repos, followers: profile.followers, stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0), forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0) });
      } catch { if (!controller.signal.aborted) setGithub(null); }
    }
    void load();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen(open => !open);
      }
      if (event.key === "Escape") setPaletteOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredCommands = useMemo(() => commands.filter(item => (item.label + " " + item.detail + " " + item.keys).toLowerCase().includes(query.toLowerCase())), [query]);
  const goTo = (href: string) => {
    setPaletteOpen(false);
    setQuery("");
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const copyGithub = async () => {
    try {
      await navigator.clipboard.writeText("https://github.com/bekruzbek-dev");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch { window.open("https://github.com/bekruzbek-dev", "_blank", "noopener,noreferrer"); }
  };

  return <>
    <section className="feature-globe-section reveal-section" id="global-network">
      <div className="section-wrap">
        <div className="section-kicker">07 / GLOBAL CONNECTIONS</div>
        <div className="feature-section-heading"><div><h2>Ideas have no borders.</h2><p>Global mindset · Built in Uzbekistan · Open to the world</p></div><span className="feature-live"><i/> INTERACTIVE GLOBE</span></div>
        <div className="globe-layout">
          <div className="globe-stage" aria-label="Interactive stylized globe">
            <div className="globe-orbit globe-orbit-one"/><div className="globe-orbit globe-orbit-two"/>
            <div className="globe-sphere"><div className="globe-grid-lines"/><button className="globe-pin pin-uz" onClick={()=>setGlobeActive("UZBEKISTAN")} aria-label="Uzbekistan location"><span/></button><button className="globe-pin pin-eu" onClick={()=>setGlobeActive("EUROPE")} aria-label="Europe region"><span/></button><button className="globe-pin pin-us" onClick={()=>setGlobeActive("NORTH AMERICA")} aria-label="North America region"><span/></button></div>
            <div className="globe-stage-label"><Globe2 size={14}/> ERALIYEV TECH · GLOBAL</div>
          </div>
          <div className="globe-info"><span className="feature-live"><i/> SELECTED REGION</span><h3>{globeActive}</h3><p>{globeActive === "UZBEKISTAN" ? "Toshkent, O‘zbekiston — loyihalarimning boshlanish nuqtasi." : globeActive === "EUROPE" ? "Yevropa — xalqaro hamkorlik va texnologik ekotizimlar yo‘nalishi." : "Shimoliy Amerika — global developer hamjamiyati va ochiq texnologiyalar."}</p><div className="globe-region-buttons"><button className={globeActive==="UZBEKISTAN"?"is-active":""} onClick={()=>setGlobeActive("UZBEKISTAN")}>Uzbekistan</button><button className={globeActive==="EUROPE"?"is-active":""} onClick={()=>setGlobeActive("EUROPE")}>Europe</button><button className={globeActive==="NORTH AMERICA"?"is-active":""} onClick={()=>setGlobeActive("NORTH AMERICA")}>North America</button></div></div>
        </div>
      </div>
    </section>

    <section className="feature-dashboard-section reveal-section" id="live-dashboard">
      <div className="section-wrap">
        <div className="section-kicker">08 / LIVE DEVELOPER DASHBOARD</div>
        <div className="feature-section-heading"><div><h2>Open-source activity.</h2><p>GitHub public profile ma’lumotlari asosida yangilanadi.</p></div><a className="text-link" href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">GitHub profile <ExternalLink size={14}/></a></div>
        {github ? <div className="feature-metrics"><article><Github/><strong>{github.repos}</strong><span>Public repositories</span></article><article><Activity/><strong>{github.followers}</strong><span>Followers</span></article><article><Layers3/><strong>{github.stars}</strong><span>Total stars</span></article><article><ArrowUpRight/><strong>{github.forks}</strong><span>Total forks</span></article></div> : <div className="feature-dashboard-fallback"><Github/><span>GitHub ma’lumotlari hozircha yuklanmadi.</span><a href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">Profilni ochish <ExternalLink size={13}/></a></div>}
        <p className="feature-data-note">Ma’lumot manbasi: GitHub public API. Ko‘rsatkichlar GitHub tomonidan taqdim etilgan ochiq ma’lumotlardir.</p>
      </div>
    </section>

    <section className="feature-preview-section reveal-section" id="project-preview">
      <div className="section-wrap">
        <div className="section-kicker">09 / PROJECT LIVE PREVIEW</div>
        <div className="feature-section-heading"><div><h2>Explore the work.</h2><p>Loyihani tanlang va mavjud bo‘lsa, shu sahifada ko‘ring.</p></div><MonitorPlay size={25}/></div>
        <div className="preview-tabs">{featuredProjects.map(project=><button key={project.name} className={selectedProject.name===project.name?"is-active":""} onClick={()=>{setSelectedProject(project);setPreviewEnabled(false);}}>{project.name}</button>)}</div>
        <div className="preview-shell">
          {!previewEnabled ? <div className="preview-placeholder"><div className="preview-placeholder-icon"><MonitorPlay size={30}/></div><span>{selectedProject.type}</span><h3>{selectedProject.name}</h3><p>{selectedProject.description}</p><button className="feature-action-button" onClick={()=>setPreviewEnabled(true)}>Preview’ni ochish <ArrowUpRight size={15}/></button><a href={selectedProject.url} target="_blank" rel="noreferrer">Yangi oynada ochish <ExternalLink size={13}/></a></div> : <><div className="preview-toolbar"><span><i/>{selectedProject.name}</span><a href={selectedProject.url} target="_blank" rel="noreferrer">Yangi oynada ochish <ExternalLink size={13}/></a><button onClick={()=>setPreviewEnabled(false)} aria-label="Close preview"><X size={15}/></button></div><iframe title={selectedProject.name + " live preview"} src={selectedProject.url} loading="lazy" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerPolicy="strict-origin-when-cross-origin"/></>}
        </div>
        <p className="feature-data-note">Ayrim saytlar xavfsizlik siyosati sabab iframe ichida ochilmasligi mumkin. Bunday holatda “Yangi oynada ochish” havolasidan foydalaning.</p>
      </div>
    </section>

    <section className="feature-contact-section reveal-section" id="smart-contact">
      <div className="section-wrap">
        <div className="section-kicker">10 / SMART CONTACT CENTER</div>
        <div className="feature-section-heading"><div><h2>Let’s connect.</h2><p>Hamkorlik, loyiha yoki savol bo‘yicha bog‘lanish.</p></div><Mail size={25}/></div>
        <div className="smart-contact-grid"><article><span className="smart-contact-icon"><Github/></span><div><small>GITHUB</small><strong>bekruzbek-dev</strong><p>Ochiq kodlar va loyihalar.</p><a href="https://github.com/bekruzbek-dev" target="_blank" rel="noreferrer">Profilni ko‘rish <ArrowUpRight size={14}/></a></div></article><article><span className="smart-contact-icon"><MapPin/></span><div><small>LOCATION</small><strong>Uzbekistan</strong><p>Remote-friendly · Online collaboration</p><span className="contact-status">Open to learning & collaboration</span></div></article><article><span className="smart-contact-icon"><Mail/></span><div><small>DIRECT MESSAGE</small><strong>Contact form</strong><p>Saytning aloqa formasiga o‘tish.</p><button onClick={()=>goTo("#contact")}>Xabar yuborish <ArrowUpRight size={14}/></button></div></article></div>
        <button className="copy-profile-button" onClick={copyGithub}>{copied?<Check size={15}/>:<Copy size={15}/>} {copied?"GitHub havolasi nusxalandi":"GitHub profil havolasini nusxalash"}</button>
      </div>
    </section>

    <button className="command-palette-hint" onClick={()=>setPaletteOpen(true)}><Search size={15}/> Tezkor qidiruv <kbd>Ctrl K</kbd></button>
    {paletteOpen && <div className="command-overlay" role="presentation" onMouseDown={event=>{if(event.target===event.currentTarget)setPaletteOpen(false);}}><div className="command-dialog" role="dialog" aria-modal="true" aria-label="Portfolio quick navigation"><div className="command-search"><Search size={17}/><input autoFocus value={query} onChange={event=>setQuery(event.target.value)} placeholder="Bo‘lim yoki funksiya qidiring..."/><kbd>ESC</kbd><button onClick={()=>setPaletteOpen(false)} aria-label="Close search"><X size={17}/></button></div><div className="command-results">{filteredCommands.map(item=><button key={item.href} onClick={()=>goTo(item.href)}><span><strong>{item.label}</strong><small>{item.detail}</small></span><ArrowUpRight size={15}/></button>)}{filteredCommands.length===0&&<p>Hech narsa topilmadi.</p>}</div><div className="command-footer">ERALIYEV TECH · QUICK NAVIGATION</div></div></div>}
  </>;
}
