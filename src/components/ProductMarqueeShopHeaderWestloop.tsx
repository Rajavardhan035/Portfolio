/* ==================================================================
   Hero — "Westloop" ecommerce header (navbar + pill marquee + intro)
   100% self-contained.
   Needs: only React 18 + Tailwind CSS. Fonts load from Google Fonts (no npm package).

   • Fits one device viewport (100svh); smallest text is 16px
   • Scroll / trackpad / swipe drives the marquee (speed, direction, lean)
   • Every control works: nav filters, collections, journal, search,
     account, cart drawer (qty / remove / checkout), lookbook, toast
   • No global CSS: Tailwind classes + inline styles + Web Animations API
   ================================================================== */

import {
  createElement,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type HTMLAttributes,
  type PointerEvent as RPointerEvent,
  type ReactNode,
} from "react";

/* ---------------- fonts (Google Fonts, loaded at runtime) ---------------- */
const FONT_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@1,9..144,400&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&family=Instrument+Serif:ital@1&display=swap";

/* ---------------- content ---------------- */
type Product = { id: string; name: string; brand: string; tag: string; price: number; img: string; isNew?: boolean };
type Panel = null | "search" | "account" | "cart" | "collections" | "journal" | "lookbook" | "menu";

const PRODUCTS: Product[] = [
  { id: "watch", brand: "Hollis & Grant", name: "Chrono Watch", tag: "Accessories", price: 189, img: "https://cdn.header.design/aisle/aisle-product-images/chrono-watch.webp" },
  { id: "phones", brand: "Brooklyn Sound", name: "Studio Headphones", tag: "Audio", price: 249, img: "https://cdn.header.design/aisle/aisle-product-images/studio-headphones.webp", isNew: true },
  { id: "camera", brand: "Polar Bay", name: "Instant Camera", tag: "Tech", price: 129, img: "https://cdn.header.design/aisle/aisle-product-images/instant-camera.webp" },
  { id: "runner", brand: "Mesa Athletic", name: "Runner Red", tag: "Footwear", price: 139, img: "https://cdn.header.design/aisle/aisle-product-images/runner-red.webp", isNew: true },
  { id: "pack", brand: "Cascade Supply", name: "Day Pack", tag: "Accessories", price: 98, img: "https://cdn.header.design/aisle/aisle-product-images/day-pack.webp" },
  { id: "amber", brand: "Laurel Canyon", name: "Amber Eau De Parfum", tag: "Beauty", price: 86, img: "https://cdn.header.design/aisle/aisle-product-images/amber-parfum.webp", isNew: true },
  { id: "buds", brand: "Hudson Audio", name: "Wireless Buds", tag: "Audio", price: 159, img: "https://cdn.header.design/aisle/aisle-product-images/wireless-buds.webp" },
  { id: "shades", brand: "Malibu Optical", name: "Aviator Shades", tag: "Accessories", price: 74, img: "https://cdn.header.design/aisle/aisle-product-images/aviator-shades.webp" },
  { id: "smart", brand: "Northbeam", name: "Smart Watch", tag: "Tech", price: 299, img: "https://cdn.header.design/aisle/aisle-product-images/smart-watch.webp", isNew: true },
  { id: "skin", brand: "Savannah Skin", name: "Skin Ritual Set", tag: "Beauty", price: 64, img: "https://cdn.header.design/aisle/aisle-product-images/skin-ritual-set.webp" },
  { id: "court", brand: "Fifth & Main", name: "Court Classic", tag: "Footwear", price: 119, img: "https://cdn.header.design/aisle/aisle-product-images/court-classic.webp" },
  { id: "speaker", brand: "Hudson Audio", name: "Mini Speaker", tag: "Audio", price: 89, img: "https://cdn.header.design/aisle/aisle-product-images/mini-speaker.webp", isNew: true },
  { id: "noir", brand: "Beacon Hill", name: "Noir Perfume", tag: "Beauty", price: 92, img: "https://cdn.header.design/aisle/aisle-product-images/noir-perfume.webp" },
  { id: "overear", brand: "Brooklyn Sound", name: "Over-Ear Pro", tag: "Audio", price: 279, img: "https://cdn.header.design/aisle/aisle-product-images/over-ear-pro.webp" },
  { id: "canvas", brand: "Hartford Canvas", name: "Canvas Low", tag: "Footwear", price: 69, img: "https://cdn.header.design/aisle/aisle-product-images/canvas-low.webp", isNew: true },
];
const BY_ID: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const NEW = PRODUCTS.filter((p) => p.isNew);

const LAYOUT = [
  { ids: ["watch", "phones", "camera", "runner", "pack"], dir: "left", px: 46, start: 0.15 },
  { ids: ["amber", "buds", "shades", "smart", "skin"], dir: "right", px: 38, start: 0.55 },
  { ids: ["court", "speaker", "noir", "overear", "canvas"], dir: "left", px: 42, start: 0.85 },
] as const;

const CATS = ["Audio", "Footwear", "Beauty", "Accessories", "Tech"];
const NAV = ["Shop", "New In", "Collections", "Journal"] as const;
const FREE_SHIP = 75;

const JOURNAL = [
  { t: "How we pick every drop", m: "4 min", x: "Each Friday drop starts with fifty samples and ends with five. We wear, test and return-proof everything before it reaches the loop." },
  { t: "The quiet case for over-ear", m: "6 min", x: "Buds win on the commute, but nothing beats a closed-back pair for a long focus session. Here is what to look for in pads, clamp and battery." },
  { t: "Scent layering, simply", m: "3 min", x: "Start with a skin-close base, add one warm note, stop there. Three rules for wearing two fragrances without clashing." },
];

/* ---------------- shared class strings (full literal Tailwind classes) ---------------- */
const MONO = "font-['Geist_Mono',ui-monospace,monospace] tabular-nums";
const SERIF = "font-['Instrument_Serif','Times_New_Roman',serif] italic font-normal";
const CARD = "rounded-[28px] bg-white shadow-[0_30px_80px_-30px_rgba(15,15,15,0.35)] ring-1 ring-black/5";
const LABEL = "text-[16px] tracking-[-0.01em] text-[#8b8b8b]";
const ICON_BTN = "flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-[#F2F2F0]";
const SCROLL = "[&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#dddddd]";
const ULINK = "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size,color] duration-300 hover:bg-[length:100%_1px]";

/* ---------------- motion keyframes (Web Animations API) ---------------- */
const F_POP: Keyframe[] = [{ opacity: 0, translate: "0 10px", scale: "0.98" }, { opacity: 1, translate: "0 0", scale: "1" }];
const F_FADE: Keyframe[] = [{ opacity: 0 }, { opacity: 1 }];
const F_DRAWER: Keyframe[] = [{ translate: "100% 0" }, { translate: "0 0" }];
const F_UP: Keyframe[] = [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }];
const F_COUNT: Keyframe[] = [{ opacity: 0, transform: "translateY(-70%)" }, { opacity: 1, transform: "none" }];
const F_SPIN: Keyframe[] = [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }];
const F_BOB: Keyframe[] = [{ transform: "translateY(0)" }, { transform: "translateY(-4px)" }, { transform: "translateY(0)" }];
const F_PULSE: Keyframe[] = [{ boxShadow: "0 0 0 0 rgba(47,158,91,.45)" }, { boxShadow: "0 0 0 9px rgba(47,158,91,0)" }];
const F_SHIMMER: Keyframe[] = [{ backgroundPosition: "0% 50%" }, { backgroundPosition: "200% 50%" }];

/* ================================================================== */

function Pill({ p, added, onAdd }: { p: Product; added: boolean; onAdd: () => void }) {
  return (
    <button
      type="button"
      onClick={onAdd}
      aria-label={`Add ${p.name} to cart`}
      className="group/pill relative mr-[calc(var(--pill)*.26)] flex h-[var(--pill)] shrink-0 items-center gap-[calc(var(--pill)*.22)] rounded-full bg-[#F2F2F0] p-[calc(var(--pill)*.085)] pr-[calc(var(--pill)*.5)] text-left shadow-[inset_0_0_0_1px_rgba(15,15,15,.035)] transition-[background-color,box-shadow] duration-[450ms] hover:bg-white hover:shadow-[inset_0_0_0_1px_rgba(15,15,15,.06),0_6px_14px_-8px_rgba(15,15,15,.28)] [@media(hover:hover)]:cursor-none"
    >
      <span className="relative block h-[calc(var(--pill)*.83)] w-[calc(var(--pill)*.83)] shrink-0 overflow-hidden rounded-full bg-[#e4e4e2]">
        <img
          src={p.img}
          alt={p.name}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/pill:rotate-[5deg] group-hover/pill:scale-[1.12]"
        />
        <span className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(15,15,15,.06),inset_0_-14px_24px_-16px_rgba(0,0,0,.35)]" />
        <span className={`absolute inset-0 z-10 flex items-center justify-center rounded-full bg-[#0f0f0f]/75 text-white transition-opacity duration-300 ${added ? "opacity-100" : "opacity-0"}`}>
          <span className="text-[length:clamp(20px,calc(var(--pill)*.24),30px)] leading-none">✓</span>
        </span>
      </span>
      <span className="flex flex-col whitespace-nowrap">
        <span className="text-[length:max(20px,calc(var(--pill)*.22))] font-medium leading-none tracking-[-0.035em]">{p.name}</span>
        <span className="mt-[calc(var(--pill)*.075)] flex items-center gap-2 text-[length:max(16px,calc(var(--pill)*.1))] tracking-[-0.01em] text-[#8b8b8b]">
          {p.brand}
          <span className="h-1 w-1 rounded-full bg-current opacity-60" />
          <span className={`${MONO} text-[#0f0f0f]`}>${p.price}</span>
          {p.isNew && <span className="rounded-full bg-[#0f0f0f] px-2.5 py-px font-medium text-white">New</span>}
        </span>
      </span>
    </button>
  );
}

export default function Hero() {
  useGoogleFonts();

  const [cart, setCart] = useState<Record<string, number>>({ buds: 1, court: 1 });
  const [panel, setPanel] = useState<Panel>(null);
  const [filter, setFilter] = useState<string>("All");
  const [bump, setBump] = useState(false);
  const [added, setAdded] = useState<string | null>(null);
  const [toast, setToast] = useState<Product | null>(null);
  const [query, setQuery] = useState("");
  const [user, setUser] = useState<string | null>(null);
  const [form, setForm] = useState({ email: "", pass: "", err: "" });
  const [ordered, setOrdered] = useState<number | null>(null);
  const [orders, setOrders] = useState(0);
  const [openPost, setOpenPost] = useState<number | null>(0);
  const searchRef = useRef<HTMLInputElement>(null);

  /* refs driven every frame (no re-render) */
  const sectionRef = useRef<HTMLElement>(null);
  const trackRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef<number[]>([]);
  const boostRef = useRef(0); // extra px/s from scrolling, decays to 0
  const skewRef = useRef(0);
  const dirRef = useRef(1); // 1 = scrolled down, -1 = scrolled up (rows reverse)
  const hoverRef = useRef(-1);
  const panelRef = useRef<Panel>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorInner = useRef<HTMLSpanElement>(null);
  const cur = useRef({ x: -999, y: -999, tx: -999, ty: -999 });

  /* sliding nav indicator */
  const navRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [ind, setInd] = useState({ left: 0, width: 0 });

  useEffect(() => { panelRef.current = panel; }, [panel]);
  useEffect(() => { posRef.current = []; }, [filter]);

  /* timers */
  useEffect(() => { if (!bump) return; const t = setTimeout(() => setBump(false), 400); return () => clearTimeout(t); }, [bump]);
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(null), 1200); return () => clearTimeout(t); }, [added]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2600); return () => clearTimeout(t); }, [toast]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setPanel(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => { if (panel === "search") setTimeout(() => searchRef.current?.focus(), 30); }, [panel]);

  /* animation loop: marquee + lean + cursor label */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      boostRef.current *= Math.pow(0.04, dt);
      if (Math.abs(boostRef.current) < 0.5) boostRef.current = 0;
      const targetSkew = reduce ? 0 : Math.max(-6, Math.min(6, boostRef.current / 260));
      skewRef.current += (targetSkew - skewRef.current) * Math.min(1, dt * 10);
      LAYOUT.forEach((row, i) => {
        const el = trackRefs.current[i];
        if (!el) return;
        const half = el.scrollWidth / 2;
        if (!half) return;
        if (posRef.current[i] === undefined) posRef.current[i] = half * row.start;
        const sign = row.dir === "left" ? 1 : -1;
        const base = reduce || hoverRef.current === i ? 0 : row.px * dirRef.current;
        const x = (((posRef.current[i] + sign * (base + boostRef.current) * dt) % half) + half) % half;
        posRef.current[i] = x;
        el.style.transform = `translate3d(${-x}px,0,0) skewX(${(sign * skewRef.current).toFixed(2)}deg)`;
      });
      const c = cur.current;
      c.x += (c.tx - c.x) * Math.min(1, dt * 14);
      c.y += (c.ty - c.y) * Math.min(1, dt * 14);
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${c.x}px,${c.y}px,0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* wheel / trackpad / touch -> marquee speed + direction */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const push = (d: number) => {
      if (panelRef.current || d === 0) return;
      dirRef.current = d > 0 ? 1 : -1;
      boostRef.current = Math.max(-2600, Math.min(2600, boostRef.current + d * 7));
    };
    const onWheel = (e: WheelEvent) => push(Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX);
    let ty: number | null = null;
    const onStart = (e: TouchEvent) => { ty = e.touches[0].clientY; };
    const onMove = (e: TouchEvent) => {
      if (ty === null) return;
      const y = e.touches[0].clientY;
      push((ty - y) * 1.8);
      ty = y;
    };
    const onEnd = () => { ty = null; };
    el.addEventListener("wheel", onWheel, { passive: true });
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: true });
    el.addEventListener("touchend", onEnd);
    return () => {
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
    };
  }, []);

  /* cart helpers */
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = Object.entries(cart).reduce((s, [id, q]) => s + BY_ID[id].price * q, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIP ? 0 : 8;
  const add = (id: string, key?: string) => {
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
    setBump(true);
    setOrdered(null);
    if (key) setAdded(key);
    if (panel !== "cart") setToast(BY_ID[id]);
  };
  const setQty = (id: string, q: number) =>
    setCart((c) => { const n = { ...c }; if (q <= 0) delete n[id]; else n[id] = q; return n; });
  const checkout = () => { setOrdered(count); setOrders((o) => o + 1); setCart({}); };

  /* nav */
  const toggle = (p: Panel) => setPanel((c) => (c === p ? null : p));
  const activeTab =
    panel === "collections" ? "Collections" : panel === "journal" ? "Journal"
    : filter === "New" ? "New In" : CATS.includes(filter) ? "Collections" : "Shop";
  const onNav = (n: (typeof NAV)[number]) => {
    if (n === "Shop") { setFilter("All"); setPanel(null); }
    if (n === "New In") { setFilter("New"); setPanel(null); }
    if (n === "Collections") toggle("collections");
    if (n === "Journal") toggle("journal");
  };
  useLayoutEffect(() => {
    const upd = () => { const b = tabRefs.current[activeTab]; if (b) setInd({ left: b.offsetLeft, width: b.offsetWidth }); };
    upd();
    const ro = new ResizeObserver(upd);
    if (navRef.current) ro.observe(navRef.current);
    return () => ro.disconnect();
  }, [activeTab]);

  /* marquee rows for the current filter */
  const rows = useMemo(() => {
    if (filter === "All") return LAYOUT.map((r) => ({ ...r, items: r.ids.map((id) => BY_ID[id]) }));
    const pool = PRODUCTS.filter((p) => (filter === "New" ? p.isNew : p.tag === filter));
    return LAYOUT.map((r, ri) => {
      const k = ri % pool.length;
      const items = pool.length >= 6 ? pool.filter((_, i) => i % 3 === ri) : [...pool.slice(k), ...pool.slice(0, k)];
      return { ...r, items };
    });
  }, [filter]);
  const shownCount = filter === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => (filter === "New" ? p.isNew : p.tag === filter)).length;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NEW;
    return PRODUCTS.filter((p) => `${p.name} ${p.brand} ${p.tag}`.toLowerCase().includes(q));
  }, [query]);

  const signIn = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setForm((f) => ({ ...f, err: "Enter a valid email address." }));
    if (form.pass.length < 4) return setForm((f) => ({ ...f, err: "Password needs at least 4 characters." }));
    setUser(form.email); setForm({ email: "", pass: "", err: "" });
  };

  /* cursor label over pills (mouse only) */
  const showCursor = (on: boolean) => {
    if (cursorInner.current) cursorInner.current.style.transform = `translate(16px,16px) scale(${on ? 1 : 0})`;
  };
  const onRowsMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !sectionRef.current) return;
    const r = sectionRef.current.getBoundingClientRect();
    const c = cur.current;
    c.tx = e.clientX - r.left; c.ty = e.clientY - r.top;
    if (c.x < -900) { c.x = c.tx; c.y = c.ty; }
    showCursor(!!(e.target as HTMLElement).closest("button[aria-label^='Add ']"));
  };

  const dim = panel === "cart" || panel === "search" || panel === "lookbook";

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[560px] w-full flex-col overflow-hidden bg-white font-['Geist',ui-sans-serif,system-ui,sans-serif] text-[#0f0f0f] antialiased [--pill:clamp(68px,10vh,90px)] md:[--pill:clamp(80px,min(10vh,13vw),120px)] lg:[--pill:clamp(60px,min(12.5vh,11vw),150px)] max-md:[@media(max-height:760px)]:[--pill:clamp(58px,9.4vh,72px)]"
    >
      {/* ---------------- Navbar ---------------- */}
      <Reveal tag="header" y={-24} className="relative z-50 flex items-center justify-between px-5 py-5 sm:px-8 lg:px-12 lg:py-7">
        <a href="#" onClick={(e) => { e.preventDefault(); setFilter("All"); setPanel(null); }} className="flex items-center gap-2.5" aria-label="Westloop home">
          <Logo />
          <span className="text-[24px] font-semibold leading-none tracking-[-0.05em]">Westloop</span>
        </a>

        <nav ref={navRef} className="absolute left-1/2 hidden -translate-x-1/2 items-center rounded-full bg-[#F2F2F0] p-1 shadow-[inset_0_0_0_1px_rgba(15,15,15,.04)] lg:flex">
          <span
            className="absolute bottom-1 top-1 rounded-full bg-white shadow-[0_1px_2px_rgba(15,15,15,.08),0_6px_16px_-8px_rgba(15,15,15,.25)] transition-[left,width] duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{ left: ind.left, width: ind.width }}
          />
          {NAV.map((n) => (
            <button
              key={n}
              ref={(el) => { tabRefs.current[n] = el; }}
              type="button"
              onClick={() => onNav(n)}
              aria-pressed={activeTab === n}
              className={`relative z-10 rounded-full px-5 py-2.5 text-[16px] font-medium tracking-[-0.01em] transition-colors duration-300 ${activeTab === n ? "text-[#0f0f0f]" : "text-[#7a7a7a] hover:text-[#0f0f0f]"}`}
            >
              {n}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button aria-label="Search" onClick={() => toggle("search")} className={`${ICON_BTN} hidden sm:flex`}>{I.search}</button>
          <button aria-label="Account" onClick={() => toggle("account")} className={`${ICON_BTN} relative hidden sm:flex ${panel === "account" ? "bg-[#F2F2F0]" : ""}`}>
            {I.user}
            {user && <Anim tag="span" frames={F_PULSE} ms={1800} iterations={Infinity} easing="ease-out" className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#2f9e5b]" />}
          </button>
          <button
            aria-label="Cart"
            onClick={() => toggle("cart")}
            className={`ml-1 flex h-11 items-center gap-2 rounded-full bg-[#0f0f0f] pl-4 pr-1.5 text-[16px] font-medium text-white transition-transform duration-300 hover:bg-black ${bump ? "scale-110" : "scale-100"}`}
          >
            {I.bag}
            <span className="hidden sm:inline">Cart</span>
            <span className={`${MONO} flex h-8 min-w-8 items-center justify-center overflow-hidden rounded-full bg-white px-2 text-[16px] leading-none text-[#0f0f0f]`}>
              <Anim key={count} tag="span" frames={F_COUNT} ms={350} className="inline-block">
                {count}
              </Anim>
            </span>
          </button>
          <button aria-label="Menu" onClick={() => toggle("menu")} className="ml-1 flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F2F0] lg:hidden">
            {panel === "menu" ? I.close : I.menu}
          </button>
        </div>
      </Reveal>

      {/* ---------------- Pill marquee (scroll-driven) ---------------- */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-center overflow-hidden" onPointerMove={onRowsMove} onPointerLeave={() => showCursor(false)}>
        <div className="flex flex-col gap-[calc(var(--pill)*.06)] [-webkit-mask-image:linear-gradient(90deg,transparent_0,#000_6%,#000_94%,transparent_100%)] [mask-image:linear-gradient(90deg,transparent_0,#000_6%,#000_94%,transparent_100%)] max-md:[@media(max-height:760px)]:gap-[6px]">
          {rows.map((row, r) => {
            const reps = Math.max(2, Math.ceil(8 / row.items.length));
            const half = Array.from({ length: reps }).flatMap(() => row.items);
            const loop = [...half, ...half];
            return (
              <Reveal tag="div" key={`${filter}-${r}`} x={row.dir === "left" ? 80 : -80} y={0} delay={120 + r * 110}>
                <div
                  className="overflow-hidden"
                  onPointerEnter={(e) => { if (e.pointerType === "mouse") hoverRef.current = r; }}
                  onPointerLeave={() => { if (hoverRef.current === r) hoverRef.current = -1; }}
                >
                  <div className="flex w-max py-3 [transform-origin:50%_50%] [will-change:transform] max-md:[@media(max-height:760px)]:py-2" ref={(el) => { trackRefs.current[r] = el; }}>
                    {loop.map((p, i) => {
                      const key = `${r}-${i}`;
                      return <Pill key={key} p={p} added={added === key} onAdd={() => add(p.id, key)} />;
                    })}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* cursor label (mouse only) */}
      <div ref={cursorRef} className="pointer-events-none absolute left-0 top-0 z-[35]" style={{ transform: "translate3d(-999px,-999px,0)" }} aria-hidden="true">
        <span
          ref={cursorInner}
          className="flex origin-top-left items-center gap-2 whitespace-nowrap rounded-full bg-[#0f0f0f] py-2.5 pl-4 pr-3 text-[16px] font-medium text-white shadow-[0_12px_30px_-10px_rgba(0,0,0,.5)] transition-transform duration-[400ms] ease-[cubic-bezier(.2,.8,.2,1)]"
          style={{ transform: "translate(16px,16px) scale(0)" }}
        >
          Add to cart
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[16px] leading-none text-[#0f0f0f]">+</span>
        </span>
      </div>

      {/* ---------------- Bottom: left + right ---------------- */}
      <div className="relative z-10 grid grid-cols-1 gap-5 px-5 pb-6 pt-2 sm:px-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10 lg:px-12 lg:pb-10">
        <div>
          {filter !== "All" && (
            <Anim frames={F_POP} ms={300} className="mb-4 flex items-center">
              <button onClick={() => setFilter("All")} className="flex items-center gap-2 rounded-full bg-[#F2F2F0] py-1.5 pl-3.5 pr-1.5 text-[16px] text-[#5f5f5f] hover:bg-[#E9E9E6]">
                {filter === "New" ? "New In" : filter} · {shownCount} Items
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0f0f0f]">✕</span>
              </button>
            </Anim>
          )}
          <h1 className="text-[clamp(34px,8.8vw,44px)] font-medium leading-[0.94] tracking-[-0.055em] md:text-[clamp(44px,5vw,92px)]">
            <Reveal delay={200}>Everything you love,</Reveal>
            <Reveal delay={320} className="font-['Fraunces','Times_New_Roman',serif] text-[1.1em] font-normal italic leading-none tracking-[-0.04em]">
              <Anim
                tag="span"
                frames={F_SHIMMER}
                ms={6000}
                iterations={Infinity}
                easing="linear"
                className="inline-block bg-[linear-gradient(100deg,#FF7A2F_0%,#FF4D4D_30%,#FF3D8B_55%,#FF4D4D_80%,#FF7A2F_100%)] bg-[length:200%_100%] bg-clip-text pb-[.06em] pr-[.12em] text-[#FF5A2B] [-webkit-text-fill-color:transparent]"
              >
                on a loop.
              </Anim>
            </Reveal>
          </h1>
        </div>

        <div className="flex flex-col gap-5 lg:max-w-[380px] lg:items-end lg:justify-self-end lg:text-right">
          <Reveal tag="div" delay={400} className="max-md:[@media(max-height:760px)]:hidden">
            <p className="max-w-[520px] text-[16px] leading-[1.6] text-[#6b6b6b]">
              Hand-picked gear, scents and everyday essentials — <span className="text-[#0f0f0f]">new drops every Friday.</span> Free shipping over $75 and 30-day returns.
            </p>
          </Reveal>
          <Reveal tag="div" delay={500}>
            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <Button
                variant="light"
                onClick={() => setPanel("lookbook")}
                className="py-1.5 pl-1.5 pr-5"
                iconLeft={
                  <span className="block h-9 w-9 overflow-hidden rounded-full">
                    <img src={BY_ID.phones.img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover/btn:scale-110" />
                  </span>
                }
              >
                Lookbook
              </Button>
              <Button onClick={() => { setFilter("New"); setPanel(null); }} className="py-1.5 pl-5 pr-1.5" icon={<Arrow className="h-9 w-9 bg-white text-[#0f0f0f]" />}>
                Shop the drop
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ================= Overlays ================= */}
      {panel && <Anim frames={F_FADE} ms={250} onClick={() => setPanel(null)} className={`absolute inset-0 z-40 ${dim ? "bg-[#0f0f0f]/25 backdrop-blur-[3px]" : ""}`} />}

      {/* Mobile / tablet menu */}
      {panel === "menu" && (
        <Anim frames={F_POP} className={`absolute left-5 right-5 top-[84px] z-50 p-2 sm:left-auto sm:right-8 sm:w-[360px] lg:hidden ${CARD}`}>
          {NAV.map((n) => (
            <button key={n} onClick={() => onNav(n)} className={`group/btn flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left text-[20px] font-medium tracking-[-0.03em] ${activeTab === n ? "bg-[#F2F2F0]" : "hover:bg-[#F7F7F5]"}`}>
              {n} <Arrow className="h-8 w-8 text-[#b5b5b5]" />
            </button>
          ))}
          <div className="mt-1 grid grid-cols-2 gap-2 border-t border-black/5 pt-2">
            <button onClick={() => setPanel("search")} className="flex items-center justify-center gap-2 rounded-2xl bg-[#F2F2F0] py-3 text-[16px] font-medium">{I.search} Search</button>
            <button onClick={() => setPanel("account")} className="flex items-center justify-center gap-2 rounded-2xl bg-[#F2F2F0] py-3 text-[16px] font-medium">{I.user} {user ? "Account" : "Sign in"}</button>
          </div>
        </Anim>
      )}

      {/* Collections */}
      {panel === "collections" && (
        <Anim frames={F_POP} className={`absolute left-5 right-5 top-[84px] z-50 p-3 md:left-1/2 md:right-auto md:w-[660px] md:-translate-x-1/2 lg:top-[100px] ${CARD}`}>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {CATS.map((c) => {
              const items = PRODUCTS.filter((p) => p.tag === c);
              return (
                <button key={c} onClick={() => { setFilter(c); setPanel(null); }} className={`group flex items-center gap-3 rounded-[20px] p-2 text-left transition-colors ${filter === c ? "bg-[#E9E9E6]" : "bg-[#F2F2F0] hover:bg-[#E9E9E6]"}`}>
                  <span className="block h-12 w-12 shrink-0 overflow-hidden rounded-full">
                    <img src={items[0].img} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[16px] font-medium">{c}</span>
                    <span className="text-[16px] text-[#8b8b8b]">{items.length} Items</span>
                  </span>
                </button>
              );
            })}
            <button onClick={() => { setFilter("All"); setPanel(null); }} className="group/btn flex items-center justify-between rounded-[20px] bg-[#0f0f0f] px-4 py-2 text-[16px] font-medium text-white hover:bg-black">
              All products <Arrow className="h-8 w-8 bg-white/10" />
            </button>
          </div>
        </Anim>
      )}

      {/* Journal */}
      {panel === "journal" && (
        <Anim frames={F_POP} className={`absolute left-5 right-5 top-[84px] z-50 p-2 md:left-1/2 md:right-auto md:w-[540px] md:-translate-x-1/2 lg:top-[100px] ${CARD}`}>
          {JOURNAL.map((j, i) => (
            <button key={j.t} onClick={() => setOpenPost(openPost === i ? null : i)} className={`block w-full rounded-[20px] p-4 text-left transition-colors ${openPost === i ? "bg-[#F7F7F5]" : "hover:bg-[#F7F7F5]"}`}>
              <span className="flex items-center justify-between gap-4">
                <span className="text-[20px] font-medium tracking-[-0.03em]">{j.t}</span>
                <span className={`${MONO} shrink-0 text-[16px] text-[#8b8b8b]`}>{j.m}</span>
              </span>
              {openPost === i && (
                <Anim tag="span" frames={F_FADE} ms={250} className="mt-2 block text-[16px] leading-[1.6] text-[#6b6b6b]">
                  {j.x}
                </Anim>
              )}
            </button>
          ))}
        </Anim>
      )}

      {/* Account */}
      {panel === "account" && (
        <Anim frames={F_POP} className={`absolute left-5 right-5 top-[84px] z-50 p-5 sm:left-auto sm:right-8 sm:w-[360px] lg:right-12 lg:top-[100px] ${CARD}`}>
          {user ? (
            <div>
              <p className={LABEL}>Signed In</p>
              <p className="mt-1 truncate text-[20px] font-medium tracking-[-0.03em]">{user}</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="rounded-[20px] bg-[#F2F2F0] p-4"><p className="text-[28px] font-medium leading-none tracking-[-0.03em] tabular-nums">{orders}</p><p className="mt-1 text-[16px] text-[#6b6b6b]">Orders</p></div>
                <div className="rounded-[20px] bg-[#F2F2F0] p-4"><p className="text-[28px] font-medium leading-none tracking-[-0.03em] tabular-nums">{count}</p><p className="mt-1 text-[16px] text-[#6b6b6b]">In cart</p></div>
              </div>
              <Button variant="light" onClick={() => setUser(null)} className="mt-4 w-full justify-center py-3">Sign out</Button>
            </div>
          ) : (
            <form onSubmit={signIn} noValidate>
              <p className="text-[24px] font-medium tracking-[-0.04em]">Welcome <span className={`${SERIF} text-[1.1em] tracking-[-0.01em]`}>back</span></p>
              <p className="mb-4 mt-1 text-[16px] text-[#6b6b6b]">Sign in to track orders and save favourites.</p>
              <input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value, err: "" })} className="mb-2 w-full rounded-full bg-[#F2F2F0] px-5 py-3 text-[16px] outline-none ring-[#0f0f0f] placeholder:text-[#9b9b9b] focus:ring-2" />
              <input type="password" placeholder="Password" value={form.pass} onChange={(e) => setForm({ ...form, pass: e.target.value, err: "" })} className="w-full rounded-full bg-[#F2F2F0] px-5 py-3 text-[16px] outline-none ring-[#0f0f0f] placeholder:text-[#9b9b9b] focus:ring-2" />
              {form.err && <p className="mt-2 text-[16px] text-[#c0392b]">{form.err}</p>}
              <Button type="submit" className="mt-3 w-full justify-center py-3">Sign in</Button>
              <p className="mt-3 text-center text-[16px] text-[#8b8b8b]">Demo sign-in — nothing is sent anywhere.</p>
            </form>
          )}
        </Anim>
      )}

      {/* Search */}
      {panel === "search" && (
        <Anim frames={F_POP} className="absolute inset-x-0 top-0 z-[60] rounded-b-[32px] bg-white px-5 pb-6 pt-5 shadow-[0_30px_80px_-30px_rgba(15,15,15,0.35)] sm:px-8 lg:px-12 lg:pt-7">
          <div className="flex items-center gap-3 border-b border-black/10 pb-4">
            <span className="text-[#8b8b8b]">{I.search}</span>
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && results[0]) add(results[0].id); }}
              placeholder="Search headphones, perfume, sneakers…"
              className="min-w-0 flex-1 bg-transparent text-[clamp(22px,2.8vw,40px)] font-medium tracking-[-0.04em] outline-none placeholder:text-[#c4c4c4]"
            />
            <button aria-label="Close search" onClick={() => setPanel(null)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2F2F0] hover:bg-[#E9E9E6]">{I.close}</button>
          </div>
          <p className={`${LABEL} mb-3 mt-4`}>{query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : "New This Week"}</p>
          {results.length === 0 ? (
            <p className="py-6 text-[16px] text-[#6b6b6b]">No products match “{query}”. Try “audio” or “beauty”.</p>
          ) : (
            <div className={`grid max-h-[min(55vh,460px)] grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2 lg:grid-cols-3 ${SCROLL}`}>
              {results.map((p) => (
                <div key={p.id} className="flex items-center gap-3 rounded-full bg-[#F2F2F0] p-1.5 pr-2">
                  <img src={p.img} alt="" className="h-12 w-12 rounded-full object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[16px] font-medium">{p.name}</span>
                    <span className="text-[16px] text-[#8b8b8b]">{p.brand} · <span className={MONO}>${p.price}</span></span>
                  </span>
                  <Button onClick={() => add(p.id)} className="px-4 py-2">Add</Button>
                </div>
              ))}
            </div>
          )}
        </Anim>
      )}

      {/* Lookbook */}
      {panel === "lookbook" && (
        <div onClick={() => setPanel(null)} className="absolute inset-0 z-[60] flex items-center justify-center p-4 sm:p-8">
          <Anim frames={F_POP} onClick={(e) => e.stopPropagation()} className={`flex max-h-full w-full max-w-[1080px] flex-col overflow-y-auto rounded-[36px] bg-white p-5 sm:p-8 ${SCROLL}`}>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className={LABEL}>Lookbook — Drop 24</p>
                <p className="mt-2 text-[clamp(30px,3.6vw,52px)] font-medium leading-[0.95] tracking-[-0.05em]">The Winter <span className={`${SERIF} text-[1.1em] tracking-[-0.02em] text-[#8b8b8b]`}>Edit</span></p>
              </div>
              <button aria-label="Close lookbook" onClick={() => setPanel(null)} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2F2F0] hover:bg-[#E9E9E6]">{I.close}</button>
            </div>
            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
              {PRODUCTS.map((p, i) => (
                <Anim key={p.id} frames={F_UP} ms={600} delay={i * 35}>
                  <button onClick={() => add(p.id)} className="group block w-full text-left">
                    <span className="relative block aspect-[4/5] overflow-hidden rounded-[24px] bg-[#F2F2F0]">
                      <img src={p.img} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                      {p.isNew && <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-[16px] font-medium backdrop-blur">New</span>}
                      <span className="absolute bottom-2.5 right-2.5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-[#0f0f0f] text-[20px] text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">+</span>
                    </span>
                    <span className="mt-2.5 flex items-baseline justify-between gap-2">
                      <span className="truncate text-[16px] font-medium tracking-[-0.01em]">{p.name}</span>
                      <span className={`${MONO} text-[16px] text-[#8b8b8b]`}>${p.price}</span>
                    </span>
                  </button>
                </Anim>
              ))}
            </div>
          </Anim>
        </div>
      )}

      {/* Cart drawer */}
      {panel === "cart" && (
        <Anim tag="aside" frames={F_DRAWER} ms={420} easing="cubic-bezier(0.2,0.8,0.2,1)" className="absolute inset-y-0 right-0 z-[60] flex w-full max-w-[440px] flex-col bg-white shadow-[-40px_0_80px_-40px_rgba(15,15,15,0.35)] sm:rounded-l-[32px]">
          <div className="flex items-center justify-between px-6 pb-4 pt-6">
            <p className="text-[26px] font-medium tracking-[-0.04em]">Your <span className={`${SERIF} text-[1.1em] tracking-[-0.01em]`}>cart</span> <span className="tabular-nums text-[#b0b0b0]">({count})</span></p>
            <button aria-label="Close cart" onClick={() => setPanel(null)} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F2F0] hover:bg-[#E9E9E6]">{I.close}</button>
          </div>

          {ordered !== null ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <Anim tag="span" frames={F_POP} className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0f0f0f] text-[24px] text-white">✓</Anim>
              <p className="text-[26px] font-medium tracking-[-0.04em]">Order placed</p>
              <p className="mt-1 text-[16px] leading-[1.6] text-[#6b6b6b]">{ordered} item{ordered === 1 ? "" : "s"} on the way. This is a demo checkout — nothing was charged.</p>
              <Button variant="light" onClick={() => { setOrdered(null); setPanel(null); }} className="mt-5 px-5 py-3">Continue shopping</Button>
            </div>
          ) : count === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
              <DropStack size={56} />
              <p className="mt-5 text-[22px] font-medium tracking-[-0.03em]">Your cart is empty</p>
              <p className="mt-1 text-[16px] text-[#6b6b6b]">Tap any product pill to add it.</p>
              <Button onClick={() => { setFilter("New"); setPanel(null); }} className="mt-5 py-1.5 pl-5 pr-1.5" icon={<Arrow className="h-9 w-9 bg-white text-[#0f0f0f]" />}>
                Shop the drop
              </Button>
            </div>
          ) : (
            <>
              <div className="px-6">
                <div className="rounded-[20px] bg-[#F2F2F0] p-4">
                  <p className="text-[16px] text-[#6b6b6b]">
                    {subtotal >= FREE_SHIP ? <>You’ve unlocked <span className="text-[#0f0f0f]">free shipping</span></> : <>You’re <span className={`${MONO} text-[#0f0f0f]`}>${FREE_SHIP - subtotal}</span> away from free shipping</>}
                  </p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                    <div className="h-full rounded-full bg-[#0f0f0f] transition-all duration-700" style={{ width: `${Math.min(100, (subtotal / FREE_SHIP) * 100)}%` }} />
                  </div>
                </div>
              </div>
              <ul className={`mt-2 flex-1 overflow-y-auto px-6 ${SCROLL}`}>
                {Object.entries(cart).map(([id, q]) => {
                  const p = BY_ID[id];
                  return (
                    <Anim tag="li" key={id} frames={F_FADE} ms={250} className="flex items-center gap-4 border-b border-black/5 py-4">
                      <img src={p.img} alt="" className="h-[72px] w-[72px] rounded-full object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[16px] font-medium">{p.name}</p>
                        <p className="text-[16px] text-[#8b8b8b]">{p.brand}</p>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="flex items-center rounded-full bg-[#F2F2F0]">
                            <button aria-label="Decrease" onClick={() => setQty(id, q - 1)} className="h-9 w-9 rounded-full text-[18px] hover:bg-[#E9E9E6]">−</button>
                            <span className={`${MONO} w-6 text-center text-[16px]`}>{q}</span>
                            <button aria-label="Increase" onClick={() => setQty(id, q + 1)} className="h-9 w-9 rounded-full text-[18px] hover:bg-[#E9E9E6]">+</button>
                          </div>
                          <button onClick={() => setQty(id, 0)} className={`text-[16px] text-[#8b8b8b] hover:text-[#0f0f0f] ${ULINK}`}>Remove</button>
                        </div>
                      </div>
                      <p className={`${MONO} self-start pt-1 text-[16px]`}>${p.price * q}</p>
                    </Anim>
                  );
                })}
              </ul>
              <div className="border-t border-black/5 px-6 pb-6 pt-4">
                <div className="flex justify-between text-[16px] text-[#6b6b6b]"><span>Subtotal</span><span className={MONO}>${subtotal}</span></div>
                <div className="mt-1 flex justify-between text-[16px] text-[#6b6b6b]"><span>Shipping</span><span className={MONO}>{shipping === 0 ? "Free" : `$${shipping}`}</span></div>
                <div className="mt-3 flex items-baseline justify-between"><span className="text-[20px] font-medium tracking-[-0.02em]">Total</span><span className={`${MONO} text-[22px] font-medium`}>${subtotal + shipping}</span></div>
                <Button onClick={checkout} className="mt-4 w-full justify-between py-1.5 pl-6 pr-1.5" icon={<Arrow className="h-11 w-11 bg-white text-[#0f0f0f]" />}>
                  Checkout
                </Button>
              </div>
            </>
          )}
        </Anim>
      )}

      {/* Toast */}
      {toast && (
        <Anim frames={F_POP} className="absolute bottom-5 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-[#0f0f0f] p-1.5 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,.5)]">
          <img src={toast.img} alt="" className="h-9 w-9 rounded-full object-cover" />
          <span className="text-[16px] text-white/70">Added <span className="font-medium text-white">{toast.name}</span></span>
          <button onClick={() => { setToast(null); setPanel("cart"); }} className="rounded-full bg-white px-4 py-2 text-[16px] font-medium text-[#0f0f0f] transition-transform hover:-translate-y-px">View cart</button>
        </Anim>
      )}
    </section>
  );
}

/* ==================================================================
   Section-local helpers — kept in this file so the section is
   100% self-contained (no shared files, no extra packages).
   ================================================================== */

/* Adds the Google Fonts stylesheet to <head> once */
function useGoogleFonts() {
  useEffect(() => {
    const exists = Array.from(document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')).some((l) => l.getAttribute("href") === FONT_URL);
    if (exists) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = FONT_URL;
    document.head.appendChild(link);
  }, []);
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const upd = () => setReduce(m.matches);
    upd();
    m.addEventListener("change", upd);
    return () => m.removeEventListener("change", upd);
  }, []);
  return reduce;
}

/* Reveal: fades / lifts / un-blurs in when it enters the viewport and
   resets when it leaves, so the animation replays every time. */
function Reveal({
  children,
  tag = "span",
  delay = 0,
  x = 0,
  y = 64,
  className = "",
}: {
  children: ReactNode;
  tag?: "span" | "div" | "header";
  delay?: number;
  x?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const on = seen || reduce;
  const t = `1100ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`;
  return createElement(
    tag,
    {
      ref,
      className: `${tag === "span" ? "block" : ""} ${className}`,
      style: {
        opacity: on ? 1 : 0,
        transform: on ? "none" : `translate(${x}px, ${y}px) scale(0.96)`,
        filter: on ? "none" : "blur(12px)",
        transition: reduce ? "none" : `opacity ${t}, transform ${t}, filter ${t}`,
      },
    },
    children,
  );
}

/* Anim: runs a Web Animations API keyframe set when the element mounts */
type AnimProps = HTMLAttributes<HTMLElement> & {
  tag?: "div" | "span" | "aside" | "li";
  frames: Keyframe[];
  ms?: number;
  delay?: number;
  iterations?: number;
  easing?: string;
};
function Anim({ tag = "div", frames, ms = 320, delay = 0, iterations = 1, easing = "cubic-bezier(0.2,0.7,0.2,1)", ...rest }: AnimProps) {
  const ref = useRef<HTMLElement | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || typeof el.animate !== "function" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const a = el.animate(frames, { duration: ms, delay, iterations, easing, fill: iterations === Infinity ? "none" : "backwards" });
    return () => a.cancel();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return createElement(tag, { ...rest, ref });
}

/* Button: dark fill sweeps in from the left, label rolls up, lifts on hover, shrinks on click */
function Button({
  children,
  onClick,
  variant = "dark",
  type = "button",
  icon,
  iconLeft,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "dark" | "light";
  type?: "button" | "submit";
  icon?: ReactNode;
  iconLeft?: ReactNode;
  className?: string;
}) {
  const dark = variant === "dark";
  return (
    <button
      type={type}
      onClick={onClick}
      className={`group/btn relative isolate inline-flex items-center gap-3 overflow-hidden rounded-full text-[16px] font-medium transition-[transform,box-shadow,color] duration-300 ease-[cubic-bezier(.2,.8,.2,1)] hover:-translate-y-[3px] hover:shadow-[0_14px_30px_-14px_rgba(15,15,15,.45)] active:translate-y-0 active:scale-[.97] ${dark ? "bg-[#0f0f0f] text-white" : "bg-[#F2F2F0] text-[#0f0f0f] hover:text-white"} ${className}`}
    >
      <span className={`absolute inset-0 -z-10 origin-left scale-x-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/btn:scale-x-100 ${dark ? "bg-[#2b2b2b]" : "bg-[#0f0f0f]"}`} />
      {iconLeft}
      <span className="relative block overflow-hidden leading-[1.3]">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/btn:-translate-y-full">{children}</span>
        <span aria-hidden="true" className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/btn:translate-y-0">{children}</span>
      </span>
      {icon}
    </button>
  );
}

/* Arrow in a circle: moves right and turns -45° on hover (parent has group/btn) */
function Arrow({ className = "" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full ${className}`}>
      <span className="flex transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] group-hover/btn:-rotate-45 group-hover/btn:translate-x-[2px]">{I.arrow}</span>
    </span>
  );
}

/* Logo: ring with an orbiting dot */
function Logo() {
  return (
    <span className="relative block h-[22px] w-[22px] rounded-full border-2 border-[#0f0f0f]">
      <Anim tag="span" frames={F_SPIN} ms={6000} iterations={Infinity} easing="linear" className="absolute inset-[-2px] block">
        <span className="absolute -top-[3px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-[#0f0f0f]" />
      </Anim>
    </span>
  );
}

/* Stack of new-in product photos that gently bob */
function DropStack({ size }: { size: number }) {
  return (
    <span className="flex">
      {NEW.slice(0, 4).map((p, i) => (
        <Anim
          key={p.id}
          tag="span"
          frames={F_BOB}
          ms={3200}
          delay={i * 350}
          iterations={Infinity}
          easing="ease-in-out"
          className="relative block overflow-hidden rounded-full ring-[3px] ring-white"
          style={{ width: size, height: size, marginLeft: i ? -size * 0.32 : 0, zIndex: 4 - i }}
        >
          <img src={p.img} alt="" className="h-full w-full object-cover" />
        </Anim>
      ))}
    </span>
  );
}

/* Inline SVG icons */
const I = {
  search: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  user: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>,
  bag: <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1 12H6z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>,
  close: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>,
  menu: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M4 9h16M4 15h16" /></svg>,
  arrow: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
};
