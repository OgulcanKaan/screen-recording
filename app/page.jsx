"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  BriefcaseBusiness,
  Building2,
  ChevronRight,
  Clock3,
  Facebook,
  Gauge,
  Instagram,
  Landmark,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MoveUpRight,
  PackageCheck,
  Phone,
  Piano,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
  Warehouse,
  X,
} from "lucide-react";

const PremiumTechnology = dynamic(() => import("./components/PremiumTechnology"), {
  ssr: false,
  loading: () => (
    <section className="section-shell py-24 md:py-28">
      <div className="glass min-h-[360px] rounded-[2rem] p-8">
        <p className="text-xs uppercase tracking-[0.35em] text-champagne/80">Teknoloji yükleniyor</p>
        <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-champagne/70" />
        </div>
      </div>
    </section>
  ),
});

const navItems = [
  ["Neden Biz?", "why-us"],
  ["Teknoloji", "technology"],
  ["Hizmetler", "services"],
  ["İşlem", "process"],
  ["Filo", "fleet"],
  ["Kapsam", "coverage"],
  ["Temas Etmek", "contact"],
];

const stats = [
  { value: 10, suffix: "+", label: "yıllık deneyim" },
  { value: 500, suffix: "+", label: "mutlu müşteri" },
  { value: 7, suffix: "/24", label: "destek ve planlama" },
  { value: 98, suffix: "%", label: "zamanında operasyon" },
];

const cards = [
  {
    icon: ShieldCheck,
    title: "Güvenli Yük Koruma",
    text: "Taşınacak her parça, kat bilgisi, cephe erişimi ve yük güvenliği birlikte planlanır.",
  },
  {
    icon: Gauge,
    title: "Anlık Operasyon Takibi",
    text: "Ekip, araç, asansör ve rota hazırlığı tek merkezden izlenir; süreç müşteriye net aktarılır.",
  },
  {
    icon: BadgeCheck,
    title: "Uzman Ekip",
    text: "Deneyimli personel, korumalı iç mekan çalışması ve sakin iletişimle premium taşıma deneyimi sunar.",
  },
];

const services = [
  [Truck, "Asansörlü Taşıma", "Yüksek katlı binalarda hidrolik asansör sistemleri ile hızlı ve güvenli taşımacılık."],
  [BriefcaseBusiness, "Kurumsal & Perakende Taşımacılık", "Ofis, mağaza ve showroom taşımalarında planlı, kesintisiz operasyon."],
  [Piano, "Piyano, Kasa & Değerli Eşya", "Ağır, hassas ve yüksek değerli eşyalar için kontrollü taşıma süreci."],
  [Warehouse, "Depolama & Lojistik Çözümleri", "Kısa veya uzun süreli güvenli depolama ve teslimat desteği."],
];

const process = [
  "Dijital keşif",
  "Asansör planlaması",
  "Korumalı ambalajlama",
  "Kontrollü taşıma",
  "Son yerleşim",
];

const fleet = [
  ["Aurum L-34", "34 m hidrolik asansör", "Yüksek katlı konutlar"],
  ["Vector Box", "Havalı süspansiyonlu araç", "Mobilya ve hassas yük"],
  ["Atlas Platform", "Ağır yük platformu", "Piyano, kasa ve değerli eşya"],
  ["Signal Desk", "Operasyon takip sistemi", "Ege bölgesi dispatch"],
];

const testimonials = [
  "Residence taşımamızda asansör kurulumu ve bina yönetimi iletişimi kusursuzdu.",
  "Piyano taşıma süreci çok kontrollü ilerledi. Ambalajlama kalitesi gerçekten fark yaratıyor.",
  "Mağaza transferimizi gece tamamladılar ve sabah satışa hazır şekilde teslim ettiler.",
];

const egeCities = [
  ["İzmir", 31, 39],
  ["Aydın", 45, 58],
  ["Manisa", 42, 30],
  ["Muğla", 55, 75],
  ["Denizli", 68, 56],
  ["Uşak", 61, 42],
  ["Afyon", 77, 43],
  ["Kütahya", 66, 25],
];

const cases = [
  ["Vaka 01", "Beyoğlu Residence Taşıması", "İzmir / Bayraklı", "Yüksek katlı residence taşımacılığı.", "residence"],
  ["Vaka 02", "Kurumsal Ofis Taşıması", "İzmir / Karabağlar", "Planlı ofis taşıma operasyonu.", "office"],
  ["Vaka 03", "Piyano Taşıması", "İzmir / Konak", "Hassas ve titreşim kontrollü taşıma.", "piano"],
  ["Vaka 04", "Kasa Taşıması", "İzmir / Bornova", "Ağır ve güvenlikli eşya taşıması.", "safe"],
  ["Vaka 05", "Mağaza Taşıması", "Aydın / Kuşadası", "Perakende mağaza transferi.", "store"],
  ["Vaka 06", "Depolama & Lojistik", "Denizli / Merkezefendi", "Güvenli depolama ve teslimat süreci.", "storage"],
];

function useGsap() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.utils.toArray(".gsap-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 48 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 84%" },
          },
        );
      });

      const progress = document.querySelector(".process-progress");
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top",
            ease: "none",
            scrollTrigger: { trigger: ".process-track", start: "top center", end: "bottom center", scrub: true },
          },
        );
      }
    });

    return () => ctx.revert();
  }, []);
}

function MagneticButton({ children, className = "", href = "#contact", variant = "primary" }) {
  const ref = useRef(null);

  function onMove(event) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    node.style.transform = `translate(${x * 0.1}px, ${y * 0.14}px)`;
  }

  function onLeave() {
    if (ref.current) ref.current.style.transform = "translate(0, 0)";
  }

  const styles =
    variant === "primary"
      ? "border-champagne/50 bg-champagne text-obsidian"
      : "border-white/15 bg-white/[0.04] text-porcelain hover:bg-white/[0.08]";

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`magnetic inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-6 py-3 text-sm font-semibold transition max-sm:w-full ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed left-1/2 top-4 z-50 w-[min(1180px,calc(100%-28px))] -translate-x-1/2 transition-all duration-500 ${
          scrolled ? "rounded-full border border-white/10 bg-black/45 px-4 py-3 shadow-glass backdrop-blur-2xl" : "px-0 py-3"
        }`}
      >
        <nav className="flex items-center justify-between gap-4">
          <a href="#hero" className="flex min-w-0 items-center gap-3" aria-label="Aurum Lift ana sayfa">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-champagne/35 bg-champagne/10">
              <Building2 className="h-5 w-5 text-champagne" aria-hidden />
            </span>
            <span className="truncate text-sm font-semibold uppercase tracking-[0.24em] text-porcelain sm:tracking-[0.32em]">Aurum Lift</span>
          </a>
          <div className="hidden items-center gap-5 xl:flex">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} className="text-xs uppercase tracking-[0.18em] text-white/62 transition hover:text-champagne">
                {label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] xl:hidden"
            aria-label="Menüyü aç"
          >
            <Menu className="h-5 w-5" />
          </button>
          <MagneticButton className="hidden px-5 py-2.5 xl:inline-flex" href="#contact">
            Rezerv Araştırması <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </nav>
      </header>
      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
        className="fixed inset-0 z-[60] bg-obsidian/96 p-6 backdrop-blur-xl xl:hidden"
      >
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl text-champagne">Aurum Lift</span>
          <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10" aria-label="Menüyü kapat">
            <X />
          </button>
        </div>
        <div className="mt-14 grid gap-5">
          {navItems.map(([label, id], index) => (
            <motion.a
              key={id}
              initial={{ x: 30, opacity: 0 }}
              animate={open ? { x: 0, opacity: 1 } : { x: 30, opacity: 0 }}
              transition={{ delay: index * 0.04 }}
              onClick={() => setOpen(false)}
              href={`#${id}`}
              className="border-b border-white/10 pb-4 font-display text-[clamp(2rem,9vw,3rem)] text-porcelain"
            >
              {label}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </>
  );
}

function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), 900);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1, pointerEvents: done ? "none" : "auto" }}
      transition={{ duration: 0.55, ease: "easeInOut" }}
      className="fixed inset-0 z-[80] grid place-items-center bg-obsidian"
      aria-hidden={done}
    >
      <div className="text-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }} className="mx-auto mb-6 h-16 w-16 rounded-full border border-champagne/20 border-t-champagne" />
        <p className="text-xs uppercase tracking-[0.45em] text-champagne/80">Lift sistemi hazırlanıyor</p>
      </div>
    </motion.div>
  );
}

function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 280, damping: 32 });
  const smoothY = useSpring(y, { stiffness: 280, damping: 32 });

  useEffect(() => {
    const move = (event) => {
      x.set(event.clientX - 16);
      y.set(event.clientY - 16);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return <motion.div style={{ x: smoothX, y: smoothY }} className="pointer-events-none fixed z-[90] hidden h-8 w-8 rounded-full border border-champagne/60 mix-blend-screen lg:block" />;
}

function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const gx = useTransform(mx, [-0.5, 0.5], [-26, 26]);
  const gy = useTransform(my, [-0.5, 0.5], [-18, 18]);
  const words = ["güvenli", "hızlı", "korumalı", "premium"];
  const [word, setWord] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setWord((current) => (current + 1) % words.length), 1800);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <section
      id="hero"
      onMouseMove={(event) => {
        mx.set(event.clientX / window.innerWidth - 0.5);
        my.set(event.clientY / window.innerHeight - 0.5);
      }}
      className="relative isolate min-h-screen overflow-hidden"
    >
      <Image src="/hero-elevator-relocation.png" alt="Modern yüksek katlı bina yanında asansörlü taşıma operasyonu" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover opacity-60" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#050506_0%,rgba(5,5,6,.78)_38%,rgba(5,5,6,.38)_100%)]" />
      <div className="mesh-line absolute inset-0 -z-10 opacity-70" />
      <motion.div style={{ x: gx, y: gy }} className="absolute right-[8%] top-[22%] hidden h-52 w-52 rotate-45 border border-champagne/30 bg-champagne/[0.03] shadow-aureate lg:block" />
      <motion.div style={{ x: useTransform(gx, (v) => -v * 0.55), y: useTransform(gy, (v) => -v * 0.75) }} className="absolute bottom-[16%] right-[22%] hidden h-28 w-28 rounded-full border border-white/15 bg-white/[0.03] lg:block" />
      <div className="section-shell relative z-10 flex min-h-screen items-center pt-28">
        <div className="max-w-5xl">
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mb-6 inline-flex rounded-full border border-champagne/20 bg-champagne/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-champagne">
            Premium asansörlü taşımacılık
          </motion.p>
          <h1 className="max-w-5xl text-balance font-display text-[clamp(3.6rem,10vw,10.5rem)] leading-[0.88] tracking-[-0.04em]">
            Taşınmak artık{" "}
            <span className="relative inline-block overflow-hidden align-baseline">
              <motion.span key={word} initial={{ y: "100%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="gold-text inline-block">
                {words[word]}
              </motion.span>
            </span>
          </h1>
          <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className="mt-8 max-w-2xl text-lg leading-8 text-white/68">
            İzmir merkezli Aurum Lift; cam kabinli asansör sistemleri, korumalı yük planlaması ve Ege bölgesi operasyon ağıyla taşımayı daha modern, güvenilir ve kontrollü hale getirir.
          </motion.p>
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.26 }} className="mt-10 flex flex-wrap gap-4">
            <MagneticButton href="#contact">
              Ücretsiz keşif iste <MoveUpRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#technology" variant="ghost">
              Teknolojiyi incele <ChevronRight className="h-4 w-4" />
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, text }) {
  return (
    <div className="gsap-reveal mx-auto mb-14 max-w-3xl text-center">
      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-champagne/80">{kicker}</p>
      <h2 className="font-display text-[clamp(2.5rem,6vw,5.5rem)] leading-none tracking-[-0.04em]">{title}</h2>
      {text ? <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/58">{text}</p> : null}
    </div>
  );
}

function WhyChoose() {
  return (
    <section id="why-us" className="section-shell isolate py-24 md:py-28">
      <SectionTitle kicker="Neden biz?" title="Sessiz güven, görünür hassasiyet." text="Premium taşıma hizmeti, asansör kurulmadan önce müşterinin endişesini azaltmalıdır." />
      <div className="grid gap-5 lg:grid-cols-3">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.article
              key={card.title}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass group min-h-[320px] rounded-[2rem] p-8"
            >
              <div className="mb-12 grid h-14 w-14 place-items-center rounded-2xl border border-champagne/25 bg-champagne/10 text-champagne transition group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-5 font-display text-3xl">{card.title}</h3>
              <p className="leading-7 text-white/58">{card.text}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section-shell isolate py-24 md:py-28">
      <SectionTitle kicker="Hizmetler" title="Filo ve hizmet kartları." text="Başlıklar, kartlar ve içerik akışı sabit grid üzerinde hizalanır; mobilde tek kolona düşer." />
      <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {services.map(([Icon, title, text]) => (
          <article key={title} className="glass flex min-h-[280px] flex-col rounded-[1.6rem] p-7">
            <Icon className="mb-8 h-11 w-11 text-champagne" />
            <h3 className="font-display text-3xl leading-tight">{title}</h3>
            <p className="mt-4 flex-1 text-sm leading-7 text-white/56">{text}</p>
            <a href="#contact" className="mt-6 inline-flex h-10 w-16 items-center justify-center rounded-full border border-champagne/30 text-champagne transition hover:bg-champagne hover:text-obsidian" aria-label={`${title} için teklif al`}>
              <ArrowRight className="h-4 w-4" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function SpecialObject() {
  return (
    <section className="section-shell isolate py-16">
      <div className="glass grid gap-8 overflow-hidden rounded-[2rem] p-7 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div className="gsap-reveal">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-champagne/80">Özel operasyon</p>
          <h2 className="font-display text-[clamp(2.6rem,5vw,5.4rem)] leading-none tracking-[-0.04em]">Piyano, Kasa & Değerli Eşya Taşımacılığı</h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">
            Özel ekipman, titreşim önleyici ambalajlama ve kontrollü taşıma süreciyle değerli eşyalarınız güvenle taşınır.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-4">
            <strong className="gold-text font-display text-6xl">2X audit</strong>
            <span className="pb-3 text-sm uppercase tracking-[0.25em] text-white/38">operasyon kontrolü</span>
          </div>
        </div>
        <div className="relative min-h-[330px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_54%_62%,rgba(246,216,139,.24),transparent_14rem),linear-gradient(135deg,#111113,#050506)]">
          <div className="absolute inset-x-8 bottom-10 h-16 rounded-[50%] border border-champagne/45 shadow-aureate" />
          <div className="absolute left-[12%] top-[30%] h-20 w-52 rounded-t-full border-t-4 border-champagne/70 bg-black/70 shadow-aureate" />
          <div className="absolute left-[20%] top-[48%] h-20 w-64 rounded-b-3xl border border-white/10 bg-black/80" />
          <div className="absolute left-[28%] top-[26%] h-3 w-36 rotate-[-16deg] rounded-full bg-champagne/70" />
          <div className="absolute right-[16%] top-[36%] h-32 w-32 rounded-2xl border border-champagne/30 bg-[#171719] shadow-glass">
            <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-champagne/50" />
            <div className="absolute left-4 right-4 top-8 h-px bg-champagne/40" />
          </div>
          <div className="absolute right-[36%] top-[28%] h-20 w-14 rotate-6 rounded-full border border-champagne/40 bg-white/[0.04]" />
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="section-shell isolate py-24 md:py-28">
      <div className="glass gsap-reveal overflow-hidden rounded-[2.5rem] p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-champagne/80">Şirket istatistikleri</p>
            <h2 className="font-display text-[clamp(2.6rem,5vw,4.8rem)] leading-none">Ölçülen operasyon, net güven.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((stat) => (
              <Counter key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Counter({ value, suffix, label }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      let start;
      const duration = 1400;
      const step = (time) => {
        start ??= time;
        const progress = Math.min((time - start) / duration, 1);
        setCount(Math.floor(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      observer.disconnect();
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
      <div className="gold-text font-display text-5xl">
        {count.toLocaleString("tr-TR")}
        {suffix}
      </div>
      <p className="mt-3 text-sm uppercase tracking-[0.18em] text-white/45">{label}</p>
    </div>
  );
}

function Process() {
  return (
    <section id="process" className="section-shell process-track isolate py-24 md:py-28">
      <SectionTitle kicker="İşlem" title="Takip edilebilir taşıma süreci." />
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-6 top-8 h-[calc(100%-4rem)] w-px bg-white/10" />
        <div className="process-progress absolute left-6 top-8 h-[calc(100%-4rem)] w-px bg-champagne" />
        {process.map((step, index) => (
          <motion.div key={step} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative mb-8 grid grid-cols-[3rem_1fr] gap-6">
            <span className="z-10 grid h-12 w-12 place-items-center rounded-full border border-champagne/35 bg-obsidian text-champagne">{index + 1}</span>
            <div className="glass rounded-[1.5rem] p-6">
              <h3 className="font-display text-3xl">{step}</h3>
              <p className="mt-2 leading-7 text-white/55">Müşteri, bina, ekip, asansör ve rota bilgisi bu aşamada senkronize edilir.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Fleet() {
  return (
    <section id="fleet" className="section-shell isolate py-24 md:py-28">
      <SectionTitle kicker="Filo" title="Kalibre edilmiş taşıma platformu." text="Bu bölüm artık sabit grid yapısında; başlık ve kartlar birbirinin üzerine binmez." />
      <div className="grid auto-rows-fr gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {fleet.map((item, index) => (
          <article key={item[0]} className="glass group flex min-h-[360px] flex-col overflow-hidden rounded-[2rem] p-7">
            <div className="mb-8 h-40 rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_40%_20%,rgba(246,216,139,.34),transparent_14rem),linear-gradient(150deg,#151519,#070708)] p-5 transition duration-500 group-hover:scale-[1.02]">
              <Truck className="h-12 w-12 text-champagne" />
              <div className="mt-14 h-3 rounded-full bg-champagne/30" style={{ width: `${44 + index * 11}%` }} />
            </div>
            <h3 className="font-display text-4xl">{item[0]}</h3>
            <p className="mt-3 text-champagne">{item[1]}</p>
            <p className="mt-5 flex-1 leading-7 text-white/52">{item[2]}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const repeated = [...testimonials, ...testimonials];
  return (
    <section className="isolate py-24 md:py-28">
      <SectionTitle kicker="Müşteri yorumları" title="Müşteriler sakinliği hatırlar." />
      <div className="overflow-hidden">
        <div className="marquee flex w-max gap-5">
          {repeated.map((quote, index) => (
            <article key={`${quote}-${index}`} className="glass w-[86vw] max-w-[520px] rounded-[2rem] p-8">
              <div className="mb-10 flex items-center justify-between">
                <Sparkles className="h-7 w-7 text-champagne" />
                <button type="button" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04]" aria-label="Video yorumu oynat">
                  <Play className="h-4 w-4 fill-champagne text-champagne" />
                </button>
              </div>
              <p className="font-display text-3xl leading-tight text-porcelain">"{quote}"</p>
              <p className="mt-8 text-xs uppercase tracking-[0.28em] text-white/38">Doğrulanmış müşteri</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function CoverageMap() {
  return (
    <section id="coverage" className="section-shell isolate py-24 md:py-28">
      <SectionTitle kicker="Kapsama haritası" title="Ege Bölgesi Hizmet Ağımız" text="İzmir merkezli operasyon yapımızla İzmir, Aydın, Manisa, Muğla, Denizli, Uşak, Afyon ve Kütahya hattında profesyonel asansörlü taşımacılık hizmeti sunuyoruz." />
      <div className="glass relative min-h-[430px] overflow-hidden rounded-[2.5rem] p-6 md:p-10">
        <div className="absolute inset-6 rounded-[38%] border border-champagne/18 bg-[radial-gradient(circle_at_47%_48%,rgba(246,216,139,.2),transparent_16rem)]" />
        <svg viewBox="0 0 900 420" className="absolute inset-0 h-full w-full opacity-80" aria-hidden>
          <path d="M130 98 C210 54 302 68 382 112 C462 154 548 92 642 112 C746 134 834 204 800 286 C766 370 638 372 530 336 C438 306 350 370 238 322 C122 272 48 158 130 98Z" fill="rgba(255,255,255,.05)" stroke="rgba(246,216,139,.3)" strokeWidth="2" />
          <path d="M170 160 C250 116 340 126 420 168 C512 216 628 176 746 218" fill="none" stroke="rgba(246,216,139,.16)" strokeWidth="1.5" />
        </svg>
        {egeCities.map(([name, left, top]) => (
          <button key={name} type="button" className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }} aria-label={`${name} hizmet noktası`}>
            <span className="absolute inset-0 h-5 w-5 animate-ping rounded-full bg-champagne/30" />
            <span className="relative block h-5 w-5 rounded-full border border-obsidian bg-champagne shadow-aureate" />
            <span className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs opacity-0 backdrop-blur transition group-hover:opacity-100">{name}</span>
          </button>
        ))}
        <div className="absolute bottom-6 left-6 right-6 grid gap-3 md:grid-cols-3">
          {["İzmir merkezli planlama", "Ege bölgesi saha ekibi", "Bina ve cephe erişim kontrolü"].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-black/42 p-4 text-sm text-white/68 backdrop-blur">
              <MapPin className="mb-3 h-5 w-5 text-champagne" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseVisual({ type }) {
  const common = "absolute rounded-xl border border-champagne/25 bg-black/50 shadow-aureate";

  return (
    <div className="relative h-44 overflow-hidden bg-[radial-gradient(circle_at_45%_35%,rgba(246,216,139,.24),transparent_12rem),linear-gradient(135deg,#161619,#050506)]">
      <div className="absolute inset-0 mesh-line opacity-35" />
      {type === "residence" ? (
        <>
          <div className="absolute inset-0 bg-[url('/hero-elevator-relocation.png')] bg-cover bg-center opacity-75" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </>
      ) : null}
      {type === "office" ? (
        <>
          <div className={`${common} left-8 top-8 h-24 w-32`} />
          <div className={`${common} right-10 top-12 h-20 w-28`} />
          <BriefcaseBusiness className="absolute bottom-8 left-1/2 h-14 w-14 -translate-x-1/2 text-champagne" />
          <div className="absolute bottom-7 left-8 right-8 h-px bg-gradient-to-r from-transparent via-champagne to-transparent" />
        </>
      ) : null}
      {type === "piano" ? (
        <>
          <div className="absolute bottom-12 left-8 h-16 w-44 rounded-t-full border-t-4 border-champagne/70 bg-black/75" />
          <div className={`${common} bottom-8 left-16 h-12 w-52 rounded-b-2xl`} />
          <Piano className="absolute right-12 top-8 h-16 w-16 text-champagne" />
        </>
      ) : null}
      {type === "safe" ? (
        <>
          <div className={`${common} left-1/2 top-8 h-28 w-28 -translate-x-1/2 rounded-2xl bg-[#171719]`} />
          <div className="absolute left-1/2 top-[72px] h-12 w-12 -translate-x-1/2 rounded-full border border-champagne/60" />
          <Landmark className="absolute bottom-7 left-1/2 h-10 w-10 -translate-x-1/2 text-champagne" />
        </>
      ) : null}
      {type === "store" ? (
        <>
          <div className={`${common} left-8 top-9 h-20 w-28`} />
          <div className={`${common} right-8 top-9 h-20 w-28`} />
          <PackageCheck className="absolute bottom-8 left-12 h-12 w-12 text-champagne" />
          <Boxes className="absolute bottom-8 right-12 h-12 w-12 text-champagne" />
        </>
      ) : null}
      {type === "storage" ? (
        <>
          <div className="absolute bottom-8 left-8 right-8 grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="h-12 rounded-md border border-champagne/25 bg-[#6f4d22]/70" />
            ))}
          </div>
          <Warehouse className="absolute right-10 top-8 h-14 w-14 text-champagne" />
        </>
      ) : null}
      <div className="absolute bottom-4 left-6 right-6 h-10 rounded-[50%] border border-champagne/30" />
    </div>
  );
}

function Gallery() {
  return (
    <section className="section-shell isolate py-24 md:py-28">
      <SectionTitle kicker="Vakalar" title="Referans operasyon kartları." />
      <div className="grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cases.map(([label, title, location, text, type]) => (
          <article key={label} className="glass overflow-hidden rounded-[1.5rem]">
            <CaseVisual type={type} />
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.22em] text-champagne/80">{label}</p>
              <h3 className="mt-3 font-display text-2xl leading-tight">{title}</h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-champagne/85">
                <MapPin className="h-4 w-4" /> {location}
              </p>
              <p className="mt-3 text-sm leading-6 text-white/56">{text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-shell isolate py-24 md:py-28">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="gsap-reveal">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-champagne/80">Temas Etmek</p>
          <h2 className="font-display text-[clamp(2.7rem,6vw,5.6rem)] leading-none tracking-[-0.04em]">Özel taşıma keşfi planlayın.</h2>
          <div className="mt-10 grid gap-4">
            {[
              [Phone, "+90 212 000 00 00"],
              [Mail, "iletisim@aurumlift.com"],
              [Clock3, "7/24 operasyon desteği"],
            ].map(([Icon, text]) => (
              <div key={text} className="glass flex items-center gap-4 rounded-2xl p-4">
                <Icon className="h-5 w-5 text-champagne" />
                <span className="text-white/68">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <form className="glass gsap-reveal rounded-[2rem] p-6 md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            {["Ad Soyad", "Telefon", "Taşınma tarihi", "İl / İlçe"].map((label) => (
              <label key={label} className="group block">
                <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-white/38">{label}</span>
                <input className="w-full rounded-2xl border border-white/10 bg-black/35 px-4 py-4 text-white outline-none transition focus:border-champagne/60" aria-label={label} />
              </label>
            ))}
          </div>
          <label className="mt-5 block">
            <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-white/38">Taşıma notları</span>
            <textarea rows="5" className="w-full resize-none rounded-2xl border border-white/10 bg-black/35 px-4 py-4 text-white outline-none transition focus:border-champagne/60" aria-label="Taşıma notları" />
          </label>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <MagneticButton href="#contact">
              Danışmanlık çağrısı iste <ChevronRight className="h-4 w-4" />
            </MagneticButton>
            <div className="flex gap-3">
              {[Phone, Mail, MapPin].map((Icon, index) => (
                <a key={index} href="#contact" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-champagne transition hover:bg-champagne hover:text-obsidian" aria-label="İletişim kısayolu">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <motion.div whileHover={{ rotate: 3 }} className="mb-4 inline-flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full border border-champagne/35 bg-champagne/10">
              <Building2 className="h-5 w-5 text-champagne" />
            </span>
            <span className="font-display text-3xl text-champagne">Aurum Lift</span>
          </motion.div>
          <p className="max-w-md text-sm leading-6 text-white/45">İzmir merkezli premium asansörlü taşıma, depolama ve değerli eşya lojistiği.</p>
        </div>
        <div className="flex gap-3">
          {[Instagram, Linkedin, Facebook].map((Icon, index) => (
            <a key={index} href="#hero" className="grid h-12 w-12 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition hover:border-champagne/50 hover:text-champagne" aria-label="Sosyal medya">
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  useGsap();

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <main>
      <LoadingScreen />
      <CustomCursor />
      <motion.div style={{ scaleX }} className="fixed left-0 top-0 z-[70] h-1 w-full origin-left bg-champagne" />
      <Navbar />
      <Hero />
      <WhyChoose />
      <PremiumTechnology />
      <Services />
      <SpecialObject />
      <Stats />
      <Process />
      <Fleet />
      <Testimonials />
      <CoverageMap />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
