import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, Navigation, Scissors, Sparkles } from 'lucide-react';
import {
  ABOUT_BOUTIQUE_MOMENTS as BOUTIQUE_MOMENTS,
  BOUTIQUE_INFO,
  STORY_MODEL_IMAGE,
  buildWhatsAppLink,
} from '../data/boutiqueData';
import { WhatsAppIcon } from '../components/Icons';

const PILLARS = [
  {
    num: '01',
    icon: Scissors,
    title: 'Custom Fitting',
    text: 'Every lehenga, saree blouse, and festive outfit is tailored precisely to your measurements and comfort.',
  },
  {
    num: '02',
    icon: Sparkles,
    title: 'Fabric & Embroidery',
    text: 'Thoughtful weaves, zari borders, and fine detailing selected to celebrate Indian craft and timeless style.',
  },
  {
    num: '03',
    icon: MapPin,
    title: 'Visit in Bapu Nagar',
    text: 'Personal styling consultations at our boutique in Bapu Nagar, Bhilwara, Rajasthan.',
  },
];

function PopOutArchPortrait({ className = '' }) {
  return (
    <div className={`relative mx-auto ${className}`}>
      <div className="relative w-full aspect-[4/4.5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[12px] md:-inset-[14px] rounded-t-full border border-[#B89B55]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-t-full overflow-hidden border border-[#B89B55]/40 shadow-[0_22px_52px_rgba(43,39,35,0.09)]"
          style={{
            background:
              'linear-gradient(180deg, #E6D2A2 0%, #F1E3C3 42%, #F9F3E6 80%, #FDFBF7 100%)',
          }}
        >
          <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#2B2723]/14 via-[#2B2723]/5 to-transparent" />
        </div>

        {/* Lower clipped layer */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ clipPath: 'inset(46% 0% 0% 0%)' }}
        >
          <img
            src={STORY_MODEL_IMAGE}
            alt=""
            aria-hidden="true"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[108%] w-auto max-w-none object-contain object-bottom"
            style={{
              filter: 'drop-shadow(0 16px 24px rgba(43, 39, 35, 0.18))',
            }}
          />
        </div>
        {/* Upper breakout layer */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ clipPath: 'inset(-35% -28% 54% -28%)' }}
        >
          <img
            src={STORY_MODEL_IMAGE}
            alt="NB – Nanad Bhabhi bridal & ethnic couture"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[108%] w-auto max-w-none object-contain object-bottom"
            style={{
              filter: 'drop-shadow(0 16px 24px rgba(43, 39, 35, 0.18))',
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();
  const momentsRef = useRef(null);
  const [activeMoment, setActiveMoment] = useState(0);

  useEffect(() => {
    document.title = 'About Us | NB – Nanad Bhabhi Boutique, Bhilwara';
  }, []);

  const handleMomentsScroll = () => {
    const el = momentsRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 1;
    const idx = Math.round(el.scrollLeft / (cardWidth + 14));
    setActiveMoment(Math.min(BOUTIQUE_MOMENTS.length - 1, Math.max(0, idx)));
  };

  const scrollToMoment = (idx) => {
    const el = momentsRef.current;
    if (!el) return;
    const card = el.children[idx];
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 20, behavior: 'smooth' });
      setActiveMoment(idx);
    }
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen overflow-x-clip">
      {/* ==================== MOBILE (<768px) — Luxury Brand Story ==================== */}
      <div className="md:hidden">
        {/* 1. Opening: Photo First (clears floating navbar cleanly), then Heading + Intro + Buttons */}
        <section className="bg-[#F6F0E4] pt-24 pb-12 px-5 text-center overflow-x-clip">
          {/* Extra pt-[14%] so the popped-out head stays well below the floating pill navbar */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="pt-[14%]"
          >
            <PopOutArchPortrait className="w-[78%] max-w-[290px]" />
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <h1 className="font-serif text-[34px] leading-[1.1] text-[#2B2723]">
              <span className="block">Crafted with Grace,</span>
              <span className="block italic text-[#5A0F24]">Tailored for You</span>
            </h1>

            {/* First sentence large italic serif */}
            <p className="mt-5 font-serif italic text-[20.5px] leading-[1.38] text-[#2B2723] max-w-[330px] mx-auto">
              An ethnic, bridal, and party wear boutique in Bapu Nagar, Bhilwara.
            </p>

            {/* 2 short lines of body text */}
            <p className="mt-3 text-[15px] leading-relaxed text-[#2B2723]/78 max-w-[310px] mx-auto">
              Thoughtful customisation and timeless silhouettes designed to celebrate
              every occasion.
            </p>

            {/* Tagline between two thin gold lines */}
            <div className="mt-6 flex items-center justify-center gap-3 max-w-[280px] mx-auto">
              <span className="flex-1 h-[1px] bg-[#B89B55]/65" />
              <span className="font-serif italic text-[17px] text-[#5A0F24] whitespace-nowrap">
                {BOUTIQUE_INFO.tagline}
              </span>
              <span className="flex-1 h-[1px] bg-[#B89B55]/65" />
            </div>

            {/* One gold button + simple WhatsApp text link underneath */}
            <div className="mt-7 flex flex-col items-center gap-2">
              <Link
                to="/collections"
                className="w-full max-w-[280px] min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors shadow-[0_8px_24px_rgba(184,155,85,0.26)] active:scale-[0.98]"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.16em] uppercase text-[#80672D] border-b border-[#B89B55]/50 pb-0.5 active:opacity-70"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </section>

        {/* 2. "Crafted Around You" — Clean Numbered List (01, 02, 03), No Card Backgrounds */}
        <section className="bg-[#FDFBF7] py-12 px-5">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="text-center mb-7"
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#80672D] inline-flex items-center gap-2.5 mb-2">
              <span className="w-5 h-[1px] bg-[#B89B55]" />
              <span>What We Stand For</span>
              <span className="w-5 h-[1px] bg-[#B89B55]" />
            </p>
            <h2 className="font-serif text-[32px] leading-[1.1] text-[#2B2723]">
              Crafted Around <span className="italic text-[#5A0F24]">You</span>
            </h2>
          </motion.div>

          <ol className="divide-y divide-[#B89B55]/35 border-y border-[#B89B55]/35">
            {PILLARS.map(({ num, icon: Icon, title, text }) => (
              <motion.li
                key={num}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45 }}
                className="py-5 flex items-start gap-4"
              >
                <div className="shrink-0 flex flex-col items-center gap-1 pt-0.5 w-8">
                  <span className="font-serif text-[13px] tracking-[0.14em] text-[#80672D]">
                    {num}
                  </span>
                  <Icon className="w-4 h-4 text-[#B89B55]" strokeWidth={1.4} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-serif text-[22px] leading-tight text-[#2B2723]">
                    {title}
                  </h3>
                  <p className="mt-1 text-[14px] leading-relaxed text-[#2B2723]/75">
                    {text}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </section>

        {/* 3. "Boutique Moments" — Horizontal Swipe Carousel (78% width, next card peeking, dots) */}
        <section className="bg-[#F6F0E4] py-12 px-5">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55 }}
            className="text-center mb-6"
          >
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#80672D] inline-flex items-center gap-2.5 mb-2">
              <span className="w-5 h-[1px] bg-[#B89B55]" />
              <span>Inside Our Studio</span>
              <span className="w-5 h-[1px] bg-[#B89B55]" />
            </p>
            <h2 className="font-serif text-[32px] leading-[1.1] text-[#2B2723]">
              Boutique <span className="italic text-[#5A0F24]">Moments</span>
            </h2>
          </motion.div>

          <div
            ref={momentsRef}
            onScroll={handleMomentsScroll}
            className="flex gap-3.5 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory -mx-5 px-5"
          >
            {BOUTIQUE_MOMENTS.map((item) => (
              <figure
                key={item.src}
                className="shrink-0 w-[78vw] max-w-[300px] snap-start"
              >
                <div className="overflow-hidden rounded-t-[150px] rounded-b-md bg-[#FDFBF7] aspect-[3/4] border border-[#B89B55]/25">
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <figcaption className="mt-3 text-center font-serif text-[18px] text-[#2B2723]">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Progress Dots */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            {BOUTIQUE_MOMENTS.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => scrollToMoment(idx)}
                aria-label={`View moment ${idx + 1}: ${item.caption}`}
                className="min-w-[26px] min-h-[28px] flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeMoment ? 'w-6 bg-[#B89B55]' : 'w-1.5 bg-[#B89B55]/35'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* 4. Compact Closing Invitation: "Visit our studio" */}
        <section className="bg-[#FDFBF7] pt-12 pb-20 px-5 text-center">
          <h2 className="font-serif text-[30px] leading-[1.12] text-[#2B2723]">
            Visit our <span className="italic text-[#5A0F24]">studio</span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#2B2723]/75 max-w-[290px] mx-auto">
            {BOUTIQUE_INFO.address}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 max-w-sm mx-auto">
            <a
              href={BOUTIQUE_INFO.mapShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B89B55] text-[#2B2723] px-3 py-2.5 text-[10.5px] font-medium tracking-[0.12em] uppercase whitespace-nowrap active:scale-[0.98] transition-transform"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" />
              <span>Get Directions</span>
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B89B55] bg-[#FDFBF7] text-[#2B2723] px-3 py-2.5 text-[10.5px] font-medium tracking-[0.12em] uppercase whitespace-nowrap active:bg-[#F6F0E4] transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#80672D] shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </section>
      </div>

      {/* ==================== DESKTOP (>=768px) — UNCHANGED ==================== */}
      <div className="hidden md:block">
        {/* 1. Full-Screen Editorial Hero Banner with 3D Pop-Out Arch Model */}
        <section className="relative bg-[#F6F0E4] min-h-[100svh] flex items-center pt-28 pb-16 overflow-x-clip">
          <div className="w-full max-w-[82.5rem] mx-auto px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 text-left"
            >
              <nav
                aria-label="Breadcrumb"
                className="text-[11px] tracking-[0.24em] uppercase text-[#80672D] inline-flex items-center gap-2 mb-5"
              >
                <Link to="/" className="hover:text-[#2B2723] transition-colors">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <span className="text-[#2B2723]">About</span>
              </nav>

              <p className="block text-[11px] tracking-[0.34em] uppercase text-[#80672D] mb-3">
                Our Story
              </p>

              <h1 className="font-serif text-[3.25rem] lg:text-[4rem] leading-[1.06] text-[#2B2723]">
                Crafted with Grace,{' '}
                <span className="block italic text-[#5A0F24]">Tailored for You</span>
              </h1>

              <p className="mt-6 text-[1.125rem] leading-[1.7] text-[#2B2723]/80 max-w-xl">
                Welcome to NB – Nanad Bhabhi, an ethnic, bridal, and party wear
                boutique in Bapu Nagar, Bhilwara, Rajasthan. We focus on thoughtful
                customisation and timeless silhouettes designed to celebrate every
                occasion with confidence and elegance.
              </p>

              <p className="mt-4 font-serif italic text-[1.375rem] text-[#5A0F24]">
                “{BOUTIQUE_INFO.tagline}”
              </p>

              <div className="mt-8 flex flex-row items-center gap-3.5">
                <Link
                  to="/collections"
                  className="group min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-8 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-all shadow-[0_10px_26px_rgba(184,155,85,0.28)]"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#F6F0E4] text-[#2B2723] px-8 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#80672D]" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <PopOutArchPortrait className="w-full max-w-[25rem] lg:max-w-[28.75rem] pt-[14%]" />
            </motion.div>
          </div>
        </section>

        {/* 2. Boutique Pillars */}
        <section className="bg-[#FDFBF7] py-24">
          <div className="max-w-[82.5rem] mx-auto px-10 lg:px-14">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-3">
                <span className="w-6 h-[1px] bg-[#B89B55]" />
                <span>What We Stand For</span>
                <span className="w-6 h-[1px] bg-[#B89B55]" />
              </p>
              <h2 className="font-serif text-[3rem] leading-[1.08] text-[#2B2723]">
                Crafted Around <span className="italic text-[#5A0F24]">You</span>
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-6 lg:gap-8">
              {PILLARS.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="bg-[#F6F0E4]/65 border border-[#B89B55]/30 rounded-2xl p-7 lg:p-9 transition-colors hover:border-[#B89B55]/65"
                >
                  <Icon className="w-6 h-6 text-[#80672D] mb-4" strokeWidth={1.35} />
                  <h3 className="font-serif text-[1.625rem] text-[#2B2723] leading-snug">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#2B2723]/75">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Inside the Boutique */}
        <section className="bg-[#F6F0E4] pt-24 pb-32">
          <div className="max-w-[82.5rem] mx-auto px-10 lg:px-14">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-[11px] tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-3">
                <span className="w-6 h-[1px] bg-[#B89B55]" />
                <span>Inside Our Studio</span>
                <span className="w-6 h-[1px] bg-[#B89B55]" />
              </p>
              <h2 className="font-serif text-[3rem] leading-[1.08] text-[#2B2723]">
                Boutique <span className="italic text-[#5A0F24]">Moments</span>
              </h2>
            </div>

            <div className="grid grid-cols-3 gap-6 lg:gap-8">
              {BOUTIQUE_MOMENTS.map((item) => (
                <figure key={item.src} className="group">
                  <div className="overflow-hidden rounded-t-[160px] rounded-b-lg bg-[#FDFBF7] aspect-[3/4] border border-[#B89B55]/25">
                    <img
                      src={item.src}
                      alt={item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3.5 text-center font-serif text-[20px] text-[#2B2723]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
