import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Minus, Plus, ShoppingBag, X } from "lucide-react";

const products = [
  { id: 1, name: "Forest Club Hoodie", category: "Hoodies", price: 389000, oldPrice: 449000, label: "Bestseller", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85" },
  { id: 2, name: "Essential Oversized Tee", category: "T-shirts", price: 189000, oldPrice: null, label: "New", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85" },
  { id: 3, name: "Street Runner Sneakers", category: "Poyabzal", price: 629000, oldPrice: null, label: "Limited", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85" },
  { id: 4, name: "Everyday Utility Jacket", category: "Ustki kiyim", price: 549000, oldPrice: null, label: "", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85" },
  { id: 5, name: "Minimal Court Sneakers", category: "Poyabzal", price: 579000, oldPrice: null, label: "Popular", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85" },
  { id: 6, name: "Heavyweight Core Tee", category: "T-shirts", price: 209000, oldPrice: null, label: "", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=85" },
];
const categories = ["Barchasi", "Hoodies", "T-shirts", "Ustki kiyim", "Poyabzal"];
const money = (n: number) => new Intl.NumberFormat("uz-UZ").format(n) + " so'm";

function App() {
  const [category, setCategory] = useState("Barchasi");
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const visible = useMemo(() => category === "Barchasi" ? products : products.filter(p => p.category === category), [category]);
  const cartProducts = products.filter(p => cart.includes(p.id));
  const total = cartProducts.reduce((sum, p) => sum + p.price, 0);
  const add = (id: number) => setCart(current => current.includes(id) ? current : [...current, id]);
  const remove = (id: number) => setCart(current => current.filter(x => x !== id));

  return <main>
    <div className="announcement">YANGI MAVSUM · STREETWEAR ESSENTIALS <span>—</span> O‘ZBEKISTON BO‘YLAB YETKAZIB BERISH</div>
    <header className="header shell">
      <a className="logo" href="#home"><span className="logo-symbol">TZ</span><span>TUNGI <b>ZUMRAD</b><small>STREETWEAR & FOOTWEAR</small></span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#shop" onClick={() => setMenuOpen(false)}>Katalog</a><a href="#story" onClick={() => setMenuOpen(false)}>Brend haqida</a><a href="#footer" onClick={() => setMenuOpen(false)}>Aloqa</a>
      </nav>
      <div className="header-actions"><button className="cart-button" onClick={() => setCartOpen(true)}><ShoppingBag size={17}/><span>Savat</span><b>{cart.length}</b></button><button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Menyu">{menuOpen ? <X/> : <Menu/>}</button></div>
    </header>

    <section className="hero shell" id="home">
      <div className="hero-copy"><span className="eyebrow"><i/> NEW DROP / 2027</span><h1>O‘zingga xos<br/>uslub. <em>O‘z</em><br/><em>qoidalaring.</em></h1><p>Ko‘cha madaniyatidan ilhomlangan kiyimlar va kundalik harakat uchun yaratilgan poyabzallar.</p><a className="orange-button" href="#shop">KOLLEKSIYANI KO‘RISH <ArrowUpRight size={17}/></a><div className="hero-note">TUNGI ZUMRAD <span>·</span> MADE FOR EVERYDAY MOVEMENT</div></div>
      <div className="hero-image"><img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1400&q=90" alt="Streetwear kiyim kolleksiyasi"/><div className="image-caption"><span>01 / THE NEW UNIFORM</span><b>OWN YOUR<br/>EVERYDAY.</b></div><div className="vertical-label">TUNGI ZUMRAD — 2027 COLLECTION</div></div>
      <div className="hero-bottom"><span>01 — 03</span><span className="hero-line"/><span>SCROLL TO DISCOVER</span></div>
    </section>

    <section className="ticker"><div>STREET CULTURE ✳ EVERYDAY COMFORT ✳ OWN YOUR STYLE ✳ STREET CULTURE ✳ EVERYDAY COMFORT ✳ OWN YOUR STYLE ✳</div></section>

    <section className="shop shell" id="shop">
      <div className="section-heading"><div><span className="eyebrow dark">THE COLLECTION / 01</span><h2>Yangi <em>kolleksiya.</em></h2></div><p>Tanlangan fasonlar. Kundalik qulaylik. O‘ziga xos xarakter.</p></div>
      <div className="filters">{categories.map(c => <button key={c} className={category === c ? "filter active" : "filter"} onClick={() => setCategory(c)}>{c}</button>)}<span className="product-count">{visible.length} TA MAHSULOT</span></div>
      <div className="product-grid">{visible.map(p => <article className="product" key={p.id}><div className="product-photo"><img src={p.image} alt={p.name}/>{p.label && <span className="product-label">{p.label}</span>}<button className="quick-add" onClick={() => add(p.id)}>{cart.includes(p.id) ? <><Check size={15}/> Savatda</> : <><Plus size={15}/> Savatga</>}</button></div><div className="product-meta"><div><h3>{p.name}</h3><span>{p.category}</span></div><div className="price">{money(p.price)}{p.oldPrice && <del>{money(p.oldPrice)}</del>}</div></div></article>)}</div>
      <div className="shop-bottom"><span>YANGI DROP · CHEKLANGAN MIQDOR</span><a href="#footer">Barcha savollar uchun <ArrowRight size={15}/></a></div>
    </section>

    <section className="story" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85" alt="Street fashion editorial"/></div><div className="story-copy"><span className="eyebrow">02 / OUR POINT OF VIEW</span><h2>Uslub — bu<br/><em>o‘zing bo‘lish.</em></h2><p>TUNGI ZUMRAD — shahar ritmi, erkin harakat va shaxsiy ifodadan ilhomlangan streetwear brendi. Bizning yondashuvimiz sodda: kiyim qulay bo‘lsin, dizayn xarakterga ega bo‘lsin.</p><div className="story-points"><span><b>01</b> O‘ylangan dizayn</span><span><b>02</b> Kundalik qulaylik</span><span><b>03</b> O‘ziga xos uslub</span></div><a className="story-link" href="#shop">KOLLEKSIYANI KASHF ETISH <ArrowUpRight size={16}/></a></div></section>

    <section className="service-strip"><div><span>01</span><b>Oson tanlov</b><small>Sevimli uslubingni top</small></div><div><span>02</span><b>Qulay buyurtma</b><small>Savatga qo‘sh va so‘rov yubor</small></div><div><span>03</span><b>Yordam xizmati</b><small>Savollaringizga javob beramiz</small></div></section>

    <footer className="footer" id="footer"><div className="footer-main shell"><div><a className="logo footer-logo" href="#home"><span className="logo-symbol">TZ</span><span>TUNGI <b>ZUMRAD</b><small>STREETWEAR & FOOTWEAR</small></span></a><p>Shahar ritmiga mos uslub.</p></div><div className="footer-links"><span>BO‘LIMLAR</span><a href="#shop">Katalog</a><a href="#story">Brend haqida</a><a href="#home">Yuqoriga</a></div><div className="footer-contact"><span>ALOQA</span><p>Buyurtma va hamkorlik bo‘yicha</p><a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a></div></div><div className="footer-bottom shell"><span>© 2027 TUNGI ZUMRAD</span><span>MADE FOR YOUR EVERYDAY.</span><span>UZBEKISTAN</span></div></footer>

    {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><div><span className="eyebrow dark">YOUR SELECTION</span><h2>Savat <em>({cart.length})</em></h2></div><button onClick={() => setCartOpen(false)} aria-label="Yopish"><X/></button></div>{cartProducts.length ? <><div className="cart-items">{cartProducts.map(p => <div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div><b>{p.name}</b><span>{money(p.price)}</span><button onClick={() => remove(p.id)}>O‘chirish</button></div><button className="remove" onClick={() => remove(p.id)} aria-label="O‘chirish"><Minus size={15}/></button></div>)}</div><div className="cart-total"><span>Jami</span><b>{money(total)}</b></div><a className="orange-button checkout" href="https://instagram.com/" target="_blank" rel="noreferrer">BUYURTMA BERISH <ArrowUpRight size={16}/></a><p className="drawer-hint">Buyurtma tafsilotlarini Instagram orqali kelishib olishingiz mumkin.</p></> : <div className="empty-cart"><ShoppingBag size={32}/><b>Savatingiz hozircha bo‘sh</b><span>Kolleksiyadan mahsulot tanlang.</span><button onClick={() => setCartOpen(false)}>Katalogga qaytish <ArrowRight size={15}/></button></div>}</aside></div>}
  </main>;
}
export default App;