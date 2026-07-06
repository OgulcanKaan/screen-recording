"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRightLeft, Calculator, CheckCircle2, Clock3, Home, MapPin, PackageCheck, Route, Truck, Zap } from "lucide-react";

const regionData = {
  İzmir: {
    x: 31,
    y: 39,
    districts: {
      Karabağlar: ["Bahçelievler", "Yeşilyurt", "Üçkuyular", "Fahrettin Altay", "Güzelyalı", "Hatay", "Esendere"],
      Bayraklı: ["Mansuroğlu", "Adalet", "Soğukkuyu", "Osmangazi"],
      Konak: ["Alsancak", "Güzelyalı", "Göztepe", "Mithatpaşa"],
      Bornova: ["Kazımdirik", "Erzene", "Atatürk", "Evka 3"],
    },
  },
  Aydın: {
    x: 45,
    y: 58,
    districts: {
      Kuşadası: ["Türkmen", "Kadınlar Denizi", "Davutlar", "Güzelçamlı"],
      Efeler: ["Mimar Sinan", "Ata", "Güzelhisar", "Kurtuluş"],
    },
  },
  Manisa: {
    x: 42,
    y: 30,
    districts: {
      Yunusemre: ["Uncubozköy", "Güzelyurt", "Muradiye", "Laleli"],
      Şehzadeler: ["Nişancıpaşa", "Dilşikar", "Utku", "Sakarya"],
    },
  },
  Muğla: {
    x: 55,
    y: 75,
    districts: {
      Bodrum: ["Konacık", "Bitez", "Yalıkavak", "Ortakent"],
      Menteşe: ["Kötekli", "Emirbeyazıt", "Orhaniye", "Muslihittin"],
    },
  },
  Denizli: {
    x: 68,
    y: 56,
    districts: {
      Merkezefendi: ["Servergazi", "Yenişehir", "Gerzele", "Sümer"],
      Pamukkale: ["Kınıklı", "Çamlaraltı", "Zeytinköy", "Akköy"],
    },
  },
  Uşak: {
    x: 61,
    y: 42,
    districts: {
      Merkez: ["İsmetpaşa", "Kemalöz", "Dikilitaş", "Karaağaç"],
      Banaz: ["Cumhuriyet", "Şehitler", "Dilek", "31 Ağustos"],
    },
  },
  Afyon: {
    x: 77,
    y: 43,
    districts: {
      Merkez: ["Dumlupınar", "Uydukent", "Sahipata", "Selçuklu"],
      Sandıklı: ["Çakır", "Ece", "Yunus Emre", "Zafer"],
    },
  },
  Kütahya: {
    x: 66,
    y: 25,
    districts: {
      Merkez: ["Alipaşa", "Fatih", "Yunusemre", "Dumlupınar"],
      Tavşanlı: ["Durak", "Yeni", "Ada", "Moymul"],
    },
  },
};

const cityNames = Object.keys(regionData);

function getDistricts(city) {
  return Object.keys(regionData[city].districts);
}

function getNeighborhoods(city, district) {
  return regionData[city].districts[district] || [];
}

function regionDistance(from, to) {
  const a = regionData[from];
  const b = regionData[to];
  return Math.max(12, Math.round(Math.hypot(a.x - b.x, a.y - b.y) * 8.5));
}

function useCount(value) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    let start;
    const from = display;
    const duration = 620;
    const tick = (time) => {
      start ??= time;
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (value - from) * eased));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);

  return display;
}

function ElevatorScene({ progress }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const liftTop = 62 - progress * 38 + mouse.y * 4;
  const shift = mouse.x * 10;

  return (
    <div
      className="relative h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_54%_42%,rgba(246,216,139,.18),transparent_18rem),linear-gradient(135deg,#111113,#050506)] lg:h-[600px]"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setMouse({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      }}
    >
      <div className="absolute inset-0 opacity-60 mesh-line" />
      <div className="absolute left-[12%] top-[8%] h-[86%] w-[42%] rounded-t-[2.5rem] border border-champagne/20 bg-black/20">
        {[14, 32, 50, 68, 86].map((top) => (
          <span key={top} className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent" style={{ top: `${top}%` }} />
        ))}
        <span className="absolute left-[18%] top-0 h-full w-px bg-white/10" />
        <span className="absolute right-[18%] top-0 h-full w-px bg-white/10" />
      </div>
      <div className="absolute bottom-10 left-[12%] right-[12%] h-16 rounded-[50%] border border-champagne/35 bg-champagne/5 blur-[1px]" />
      <motion.div
        className="absolute h-[34%] w-[34%] rounded-[1.8rem] border border-champagne/45 bg-[linear-gradient(135deg,rgba(210,235,255,.24),rgba(255,255,255,.04)_42%,rgba(246,216,139,.12))] shadow-aureate backdrop-blur-md"
        animate={{ top: `${liftTop}%`, x: shift, rotateY: mouse.x * 10 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ left: "50%", transform: "translate(-50%, -50%)" }}
      >
        <div className="absolute inset-x-5 top-5 h-px bg-white/30" />
        <div className="absolute bottom-5 left-5 right-5 h-12 rounded-xl border border-white/10 bg-black/40" />
        <motion.div className="absolute bottom-10 left-8 h-12 w-14 rounded-md bg-[#bd8840]" animate={{ y: Math.sin(progress * Math.PI) * -6, rotate: progress * 2 }} />
        <motion.div className="absolute bottom-10 right-9 h-10 w-16 rounded-md bg-[#8b6428]" animate={{ y: Math.sin(progress * Math.PI + 1) * -5, rotate: -progress * 2 }} />
      </motion.div>
      <div className="absolute right-8 top-8 rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur">
        <p className="text-xs uppercase tracking-[0.22em] text-champagne">Canlı lift</p>
        <p className="mt-2 text-sm text-white/60">Cam kabin sistemi</p>
      </div>
      <div className="absolute bottom-8 left-8 right-8 grid grid-cols-3 gap-3">
        {["Kat", "Yük", "Kabin"].map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-black/35 p-3 text-center text-xs uppercase tracking-[0.18em] text-white/55 backdrop-blur">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function PremiumSelect({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-[0.22em] text-white/38">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-porcelain outline-none transition focus:border-champagne/60">
        {options.map((option) => (
          <option key={option} value={option} className="bg-obsidian">
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function EgeMap({ city, district, neighborhood, onCity, onDistrict, onNeighborhood, storyProgress }) {
  const selected = regionData[city];
  const markerX = selected.x + (district.length % 5) * 1.3 - 2;
  const markerY = selected.y + (neighborhood.length % 5) * 1.1 - 2;

  return (
    <div className="glass route-panel rounded-[2rem] p-5 md:p-7">
      <div className="grid gap-4 md:grid-cols-3">
        <PremiumSelect label="İl" value={city} onChange={onCity} options={cityNames} />
        <PremiumSelect label="İlçe" value={district} onChange={onDistrict} options={getDistricts(city)} />
        <PremiumSelect label="Mahalle" value={neighborhood} onChange={onNeighborhood} options={getNeighborhoods(city, district)} />
      </div>
      <div className="relative mt-6 min-h-[340px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-[radial-gradient(circle_at_48%_52%,rgba(246,216,139,.16),transparent_18rem),#070708]">
        <svg viewBox="0 0 900 420" className="absolute inset-0 h-full w-full" role="img" aria-label="Ege Bölgesi asansörlü taşıma haritası">
          <path d="M130 98 C210 54 302 68 382 112 C462 154 548 92 642 112 C746 134 834 204 800 286 C766 370 638 372 530 336 C438 306 350 370 238 322 C122 272 48 158 130 98Z" fill="rgba(246,216,139,.08)" stroke="rgba(246,216,139,.32)" strokeWidth="2" />
          <path d="M170 160 C250 116 340 126 420 168 C512 216 628 176 746 218" fill="none" stroke="rgba(246,216,139,.16)" strokeWidth="1.5" />
          <path d="M230 118 C198 174 214 238 186 294" fill="none" stroke="rgba(246,216,139,.2)" strokeWidth="2" />
          <path d="M390 128 C358 186 344 242 312 308" fill="none" stroke="rgba(246,216,139,.12)" strokeWidth="1" />
          <path d="M492 326 C538 266 588 216 660 146" fill="none" stroke="rgba(246,216,139,.12)" strokeWidth="1" />
          {cityNames.map((name) => {
            const item = regionData[name];
            const active = name === city;
            return (
              <g key={name}>
                <circle cx={item.x * 9} cy={item.y * 4.2} r={active ? 10 : 6} fill={active ? "#f6d88b" : "#3d3422"} stroke="rgba(246,216,139,.75)" />
                <circle cx={item.x * 9} cy={item.y * 4.2} r={active ? 20 : 12} fill="transparent" stroke="rgba(246,216,139,.18)" className="city-pulse" />
                <text x={item.x * 9 + 14} y={item.y * 4.2 + 4} fill="rgba(247,242,232,.74)" fontSize="15">
                  {name}
                </text>
              </g>
            );
          })}
          <motion.path
            d={`M 279 164 C 350 120, ${markerX * 9 - 70} ${markerY * 4.2 - 42}, ${markerX * 9} ${markerY * 4.2}`}
            fill="none"
            stroke="#f6d88b"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: Math.max(0.35, storyProgress), opacity: 1 }}
            transition={{ duration: 0.8 }}
          />
        </svg>
        <motion.div
          className="absolute grid h-12 w-12 place-items-center rounded-full border border-champagne/50 bg-black/70 text-champagne shadow-aureate backdrop-blur"
          animate={{ left: `${markerX}%`, top: `${markerY}%` }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <MapPin className="h-5 w-5" />
        </motion.div>
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-black/55 p-4 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.22em] text-white/38">Seçilen Bölge</p>
          <p className="mt-2 font-display text-2xl text-porcelain">{city} / {district} / {neighborhood}</p>
        </div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[
          ["Bölge", "Ege aktif", Route],
          ["Planlama", "Aynı gün", Clock3],
          ["Durum", "Hizmet var", CheckCircle2],
        ].map(([label, value, Icon]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <Icon className="mb-4 h-5 w-5 text-champagne" />
            <p className="text-xs uppercase tracking-[0.2em] text-white/38">{label}</p>
            <p className="mt-2 font-display text-2xl text-porcelain">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToggleCard({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-2xl border p-4 text-left transition ${active ? "border-champagne/55 bg-champagne/12 text-porcelain shadow-aureate" : "border-white/10 bg-white/[0.035] text-white/54 hover:border-champagne/30"}`}
    >
      <span className="text-xs uppercase tracking-[0.2em]">{label}</span>
    </button>
  );
}

function PriceCalculator({ city, district, neighborhood, onCity, onDistrict, onNeighborhood }) {
  const [floor, setFloor] = useState(7);
  const [rooms, setRooms] = useState(3);
  const [size, setSize] = useState(120);
  const [elevator, setElevator] = useState(true);
  const [packing, setPacking] = useState(true);
  const [assembly, setAssembly] = useState(false);
  const [storage, setStorage] = useState(false);
  const distance = regionDistance("İzmir", city) + Math.round(district.length * 1.7);
  const estimate = Math.round((9500 + distance * 24 + floor * 520 + rooms * 1450 + size * 39 + (elevator ? 4200 : 0) + (packing ? 3200 : 0) + (assembly ? 2200 : 0) + (storage ? 4800 : 0)) / 100) * 100;
  const duration = Math.round(3 + distance / 80 + rooms * 0.9 + floor * 0.18 + (packing ? 1.5 : 0) + (assembly ? 1 : 0));
  const animatedPrice = useCount(estimate);
  const animatedDuration = useCount(duration);
  const progress = Math.min(100, Math.round((rooms * 12 + floor * 4 + size / 4 + distance / 10) / 2));
  const packageName = estimate > 36000 ? "Aurum Signature" : estimate > 24000 ? "Executive Lift" : "Precision Essential";

  return (
    <div className="glass calculator-panel rounded-[2rem] p-5 md:p-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-champagne/80">Canlı taşıma hesaplayıcı</p>
          <h3 className="mt-3 font-display text-4xl">Bölgeye göre anlık teklif zekası.</h3>
        </div>
        <Calculator className="hidden h-10 w-10 text-champagne sm:block" />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <PremiumSelect label="İl" value={city} onChange={onCity} options={cityNames} />
        <PremiumSelect label="İlçe" value={district} onChange={onDistrict} options={getDistricts(city)} />
        <PremiumSelect label="Mahalle" value={neighborhood} onChange={onNeighborhood} options={getNeighborhoods(city, district)} />
      </div>
      <div className="mt-5 grid gap-5">
        {[
          ["Kat sayısı", floor, setFloor, 0, 24],
          ["Oda sayısı", rooms, setRooms, 1, 7],
          ["Ev büyüklüğü m²", size, setSize, 45, 320],
        ].map(([label, value, setter, min, max]) => (
          <label key={label} className="block rounded-2xl border border-white/10 bg-black/25 p-4">
            <span className="mb-3 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em] text-white/45">
              {label}
              <strong className="text-champagne">{value}</strong>
            </span>
            <input value={value} min={min} max={max} onChange={(event) => setter(Number(event.target.value))} type="range" className="premium-range w-full" />
          </label>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {[
          [elevator, setElevator, "Asansör gerekli"],
          [packing, setPacking, "Ambalajlama hizmeti"],
          [assembly, setAssembly, "Mobilya montajı"],
          [storage, setStorage, "Depolama hizmeti"],
        ].map(([active, setter, label]) => (
          <ToggleCard key={label} active={active} label={label} onClick={() => setter(!active)} />
        ))}
      </div>
      <div className="mt-6 rounded-[1.5rem] border border-champagne/20 bg-champagne/[0.08] p-5">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/42">Tahmini fiyat</p>
            <p className="gold-text mt-2 font-display text-5xl">{animatedPrice.toLocaleString("tr-TR")} TL</p>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs uppercase tracking-[0.22em] text-white/42">Tahmini süre</p>
            <p className="mt-2 font-display text-4xl">{animatedDuration}-{animatedDuration + 2} saat</p>
          </div>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div animate={{ width: `${progress}%` }} className="h-full rounded-full bg-champagne" />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-black/30 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/38">Önerilen paket</p>
            <p className="mt-2 text-lg text-porcelain">{packageName}</p>
          </div>
          <div className="rounded-2xl bg-black/30 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-white/38">Servis önerisi</p>
            <p className="mt-2 text-lg text-porcelain">{elevator ? `${city} / ${district} için dış cephe asansör ekibi` : "İç taşıma ekibi + premium ambalajlama"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PremiumTechnology() {
  const storyRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [city, setCity] = useState("İzmir");
  const [district, setDistrict] = useState("Karabağlar");
  const [neighborhood, setNeighborhood] = useState("Yeşilyurt");
  const smoothProgress = useSpring(progress, { stiffness: 90, damping: 22 });
  const lineHeight = useTransform(smoothProgress, [0, 1], ["8%", "100%"]);

  const districtOptions = useMemo(() => getDistricts(city), [city]);

  useEffect(() => {
    if (!districtOptions.includes(district)) {
      const nextDistrict = districtOptions[0];
      setDistrict(nextDistrict);
      setNeighborhood(getNeighborhoods(city, nextDistrict)[0]);
      return;
    }
    const neighborhoods = getNeighborhoods(city, district);
    if (!neighborhoods.includes(neighborhood)) setNeighborhood(neighborhoods[0]);
  }, [city, district, neighborhood, districtOptions]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: storyRef.current,
        start: "top 75%",
        end: "bottom 30%",
        scrub: true,
        onUpdate: (self) => setProgress(self.progress),
      });
      gsap.fromTo(".tech-reveal", { autoAlpha: 0, y: 56 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: storyRef.current, start: "top 72%" } });
    }, storyRef);
    return () => ctx.revert();
  }, []);

  function handleCity(nextCity) {
    const nextDistrict = getDistricts(nextCity)[0];
    setCity(nextCity);
    setDistrict(nextDistrict);
    setNeighborhood(getNeighborhoods(nextCity, nextDistrict)[0]);
  }

  function handleDistrict(nextDistrict) {
    setDistrict(nextDistrict);
    setNeighborhood(getNeighborhoods(city, nextDistrict)[0]);
  }

  return (
    <section id="technology" ref={storyRef} className="relative isolate overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 -z-10 mesh-line opacity-40" />
      <div className="section-shell relative">
        <div className="tech-reveal mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-champagne/80">Teknoloji</p>
          <h2 className="font-display text-[clamp(2.6rem,6vw,5.6rem)] leading-none tracking-[-0.04em]">Asansörden bölge seçimine kadar tek akıllı sistem.</h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-white/58">
            Cam kabinli taşıma modelimiz, Ege bölgesi operasyon haritamız ve canlı hesaplayıcımız aynı premium akış içinde çalışır.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-white/10 lg:block">
            <motion.div style={{ height: lineHeight }} className="w-px bg-champagne shadow-aureate" />
          </div>
          <div className="grid gap-7 lg:pl-14">
            <div className="tech-reveal grid gap-7 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
              <div>
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne/20 bg-champagne/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-champagne">
                  <Zap className="h-4 w-4" /> Scroll bağlantılı lift modeli
                </span>
                <h3 className="font-display text-[clamp(2.5rem,5vw,4.9rem)] leading-none">Hizmet daha anlatılmadan anlaşılır.</h3>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/58">
                  3D cam kabin, bina cephesi, korumalı yük kutuları, altın kat çizgileri ve mouse perspektifi ziyaretçiye doğrudan asansörlü taşıma uzmanlığını gösterir.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-3">
                  {[
                    [Home, "Kat senkronu"],
                    [PackageCheck, "Yük koruması"],
                    [ArrowRightLeft, "Mouse perspektifi"],
                  ].map(([Icon, text]) => (
                    <div key={text} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                      <Icon className="mb-3 h-5 w-5 text-champagne" />
                      <p className="text-sm text-white/58">{text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass overflow-hidden rounded-[2rem] p-2">
                <ElevatorScene progress={progress} />
              </div>
            </div>
            <div className="tech-reveal grid gap-7 xl:grid-cols-[1.05fr_0.95fr]">
              <EgeMap city={city} district={district} neighborhood={neighborhood} onCity={handleCity} onDistrict={handleDistrict} onNeighborhood={setNeighborhood} storyProgress={progress} />
              <PriceCalculator city={city} district={district} neighborhood={neighborhood} onCity={handleCity} onDistrict={handleDistrict} onNeighborhood={setNeighborhood} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
