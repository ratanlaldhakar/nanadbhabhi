import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUp,
  ChevronDown,
  Clock,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import {
  BOUTIQUE_INFO,
  NAV_LINKS,
  buildWhatsAppLink,
  isPlaceholderText,
} from '../data/boutiqueData';
import { InstagramIcon, WhatsAppIcon } from './Icons';
import { useSmoothScroll } from '../context/SmoothScrollContext';
import { NAVBAR_SCROLL_OFFSET } from '../config/smoothScroll';

function FooterLink({ link, isOnHome, className, onHashClick }) {
  if (link.isRoute || !isOnHome) {
    return (
      <Link to={link.to} className={className}>
        {link.label}
      </Link>
    );
  }
  return (
    <a
      href={link.href}
      onClick={(e) => {
        e.preventDefault();
        onHashClick?.(link.href);
      }}
      className={className}
    >
      {link.label}
    </a>
  );
}

function MobileAccordion({ title, isOpen, onToggle, children }) {
  return (
    <div className="border-b border-[#B89B55]/25">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full min-h-[52px] flex items-center justify-between py-3 text-left cursor-pointer"
      >
        <span className="font-serif text-[22px] tracking-[0.04em] text-[#2B2723]">
          {title}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#80672D] transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          strokeWidth={1.6}
        />
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 pt-1">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const isOnHome = location.pathname === '/';
  const [openAccordion, setOpenAccordion] = useState(null);
  const [isDesktopFooter, setIsDesktopFooter] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const shouldReduceMotion = useReducedMotion();
  const smoothScroll = useSmoothScroll();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktopFooter(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const headingWords = ['Find', 'the', 'outfit', 'that'];
  const italicWords = ['defines', 'you'];

  const realHours = BOUTIQUE_INFO.hours.filter(
    (entry) => !isPlaceholderText(entry.time)
  );

  const scrollToTop = () => {
    smoothScroll?.scrollTo(0);
  };

  const scrollToHash = (hash) => {
    smoothScroll?.scrollTo(hash, { offset: NAVBAR_SCROLL_OFFSET });
  };

  const toggleAccordion = (key) => {
    setOpenAccordion((curr) => (curr === key ? null : key));
  };

  const hoverUnderlineClass =
    "relative inline-block py-0.5 text-[#2B2723]/80 hover:text-[#80672D] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#B89B55] hover:after:w-full after:transition-all after:duration-300";

  return (
    <motion.footer
      id="site-footer"
      initial={shouldReduceMotion ? false : { y: 24, opacity: 0.92 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-20 -mt-9 sm:-mt-12 md:-mt-16 overflow-x-clip text-[#2B2723] will-change-transform"
    >
      {/* Gently arched top edge with thin antique gold line (blends over ANY preceding section background) */}
      <div
        className="relative w-full overflow-hidden leading-none bg-transparent"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-9 sm:h-12 md:h-16"
        >
          <path
            d="M0,72 L0,46 Q720,-22 1440,46 L1440,72 Z"
            fill="#F6F0E4"
          />
          <path
            d="M0,46 Q720,-22 1440,46"
            fill="none"
            stroke="#B89B55"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div
        style={{
          background:
            'linear-gradient(180deg, #F6F0E4 0%, #F1E8D5 58%, #EAE0C7 100%)',
        }}
      >

      {/* ================= DESKTOP (768px and above) ================= */}
      <div className="hidden md:block relative z-10 max-w-[1320px] mx-auto px-8 lg:px-14 pt-12 lg:pt-16 pb-10">
        {/* 1. Top Strip: Word-by-word heading reveal + simple text links (no duplicate pill buttons) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#B89B55]/25">
          <div>
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#80672D] mb-2.5">
              NB – Nanad Bhabhi · Bhilwara
            </p>
            <h2 className="font-serif text-[2.375rem] lg:text-[3.125rem] leading-[1.06] text-[#2B2723] flex flex-wrap gap-x-[0.26em]">
              {headingWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              ))}
              {italicWords.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : (headingWords.length + idx) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block italic text-[#5A0F24]"
                >
                  {word}
                </motion.span>
              ))}
            </h2>
          </div>

          <div className="flex items-center gap-7 shrink-0 text-[12px] tracking-[0.18em] uppercase">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 min-h-[40px] ${hoverUnderlineClass}`}
            >
              <WhatsAppIcon className="w-4 h-4 text-[#80672D]" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={BOUTIQUE_INFO.mapShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 min-h-[40px] ${hoverUnderlineClass}`}
            >
              <Navigation className="w-3.5 h-3.5 text-[#80672D]" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>

        {/* 2. Four Columns (fade up after heading) */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, delay: shouldReduceMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-12 gap-8 lg:gap-10 py-12"
        >
          {/* Col 1: Brand + Short Text */}
          <div className="col-span-12 lg:col-span-3">
            <Link
              to="/"
              onClick={() => isOnHome && scrollToTop()}
              className="inline-flex items-center gap-3 mb-4"
            >
              <img
                src={BOUTIQUE_INFO.logo}
                alt="NB – Nanad Bhabhi"
                loading="lazy"
                className="h-11 w-auto object-contain"
              />
              <div>
                <p className="font-serif text-xl tracking-[0.16em] uppercase text-[#2B2723]">
                  Nanad Bhabhi
                </p>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#80672D]">
                  {BOUTIQUE_INFO.tagline}
                </p>
              </div>
            </Link>
            <p className="text-[14px] leading-relaxed text-[#2B2723]/75 max-w-xs">
              Ethnic, bridal, and party wear boutique in Bapu Nagar, Bhilwara.
              Thoughtful customisation crafted personally for every occasion.
            </p>
          </div>

          {/* Col 2: Explore (Two-Column Links) */}
          <div className="col-span-4 lg:col-span-3">
            <h3 className="font-serif text-xl text-[#2B2723] mb-4">Explore</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <FooterLink
                    link={link}
                    isOnHome={isOnHome}
                    onHashClick={scrollToHash}
                    className={hoverUnderlineClass}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact + Small Rounded Google Map Preview */}
          <div className="col-span-5 lg:col-span-4">
            <h3 className="font-serif text-xl text-[#2B2723] mb-4">Contact</h3>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2.5 ${hoverUnderlineClass}`}
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#80672D] shrink-0" />
                  <span>WhatsApp: {BOUTIQUE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BOUTIQUE_INFO.phoneHref}
                  className={`inline-flex items-center gap-2.5 ${hoverUnderlineClass}`}
                >
                  <Phone className="w-4 h-4 text-[#80672D] shrink-0" strokeWidth={1.6} />
                  <span>Call: {BOUTIQUE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#2B2723]/80">
                <MapPin className="w-4 h-4 text-[#80672D] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span className="leading-snug">{BOUTIQUE_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5 text-[#2B2723]/75 text-[13px]">
                <Clock className="w-4 h-4 text-[#80672D] shrink-0 mt-0.5" strokeWidth={1.6} />
                {realHours.length > 0 ? (
                  <div className="space-y-0.5">
                    {realHours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                ) : (
                  <span>Call or WhatsApp to confirm today&apos;s boutique hours.</span>
                )}
              </li>
            </ul>

            {/* Small Rounded Google Map Preview (mounted only on md+ so mobile avoids a hidden 0x0 iframe) */}
            <a
              href={BOUTIQUE_INFO.mapShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-4 overflow-hidden rounded-xl border border-[#B89B55]/35 bg-[#FDFBF7] shadow-[0_8px_22px_rgba(43,39,35,0.06)] h-[7rem] relative group"
              aria-label="Open NB – Nanad Bhabhi location in Google Maps"
            >
              {isDesktopFooter && (
                <iframe
                  title="NB – Nanad Bhabhi Map Preview"
                  src={BOUTIQUE_INFO.mapEmbedUrl}
                  className="absolute inset-0 block w-full h-full border-0 pointer-events-none"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              )}
              <span className="absolute top-2 right-2 rounded-full bg-[#FDFBF7]/90 backdrop-blur-sm border border-[#B89B55]/45 px-2.5 py-0.5 text-[9px] font-medium tracking-[0.16em] uppercase text-[#2B2723] group-hover:bg-[#B89B55] transition-colors">
                Open Map
              </span>
            </a>
          </div>

          {/* Col 4: Follow Us */}
          <div className="col-span-3 lg:col-span-2">
            <h3 className="font-serif text-xl text-[#2B2723] mb-4">Follow Us</h3>
            <ul className="space-y-3 text-[14px]">
              {BOUTIQUE_INFO.instagramLinks.map((ig) => (
                <li key={ig.url}>
                  <a
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2.5 ${hoverUnderlineClass}`}
                  >
                    <InstagramIcon className="w-4 h-4 text-[#80672D] shrink-0" />
                    <span>{ig.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* 4. Bottom Bar */}
        <div className="pt-6 border-t border-[#B89B55]/25 flex items-center justify-between gap-4 text-[12px] text-[#80672D]">
          <p>© {currentYear} {BOUTIQUE_INFO.name}. All rights reserved.</p>
          <p className="tracking-[0.16em] uppercase">
            Bapu Nagar · Bhilwara · Rajasthan
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-[#2B2723]/80 hover:text-[#80672D] transition-colors cursor-pointer group"
          >
            <span className="text-[11px] tracking-[0.18em] uppercase">
              Back to top
            </span>
            <span className="w-7 h-7 rounded-full border border-[#B89B55]/55 flex items-center justify-center group-hover:bg-[#B89B55] transition-colors">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </button>
        </div>
      </div>

      {/* ================= MOBILE (below 768px) ================= */}
      <div className="md:hidden relative z-10 px-5 pt-9 pb-8 safe-bottom">
        {/* 1. Centred logo, name & tagline */}
        <div className="text-center flex flex-col items-center">
          <Link to="/" onClick={() => isOnHome && scrollToTop()} className="inline-flex flex-col items-center">
            <img
              src={BOUTIQUE_INFO.logo}
              alt="NB – Nanad Bhabhi"
              loading="lazy"
              className="h-12 w-auto object-contain mb-2.5"
            />
            <p className="font-serif text-[22px] tracking-[0.16em] uppercase text-[#2B2723] leading-none">
              Nanad Bhabhi
            </p>
            <p className="mt-1.5 font-serif italic text-[17px] text-[#5A0F24]">
              “{BOUTIQUE_INFO.tagline}”
            </p>
          </Link>
        </div>

        {/* 2. Full-width Chat on WhatsApp button */}
        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 w-full min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-6 py-3.5 text-xs font-medium tracking-[0.2em] uppercase transition-colors shadow-[0_8px_22px_rgba(184,155,85,0.26)]"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>Chat on WhatsApp</span>
        </a>

        {/* 3. Three round icon buttons: Call, Instagram, Directions */}
        <div className="mt-6 flex items-center justify-center gap-7">
          <a
            href={BOUTIQUE_INFO.phoneHref}
            className="flex flex-col items-center gap-1.5 text-[#2B2723]"
          >
            <span className="w-12 h-12 rounded-full border border-[#B89B55]/60 bg-[#FDFBF7]/75 flex items-center justify-center text-[#80672D] active:bg-[#B89B55] transition-colors">
              <Phone className="w-4 h-4" strokeWidth={1.6} />
            </span>
            <span className="text-[10px] tracking-[0.16em] uppercase text-[#80672D]">
              Call
            </span>
          </a>

          <a
            href={BOUTIQUE_INFO.instagramLinks[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 text-[#2B2723]"
          >
            <span className="w-12 h-12 rounded-full border border-[#B89B55]/60 bg-[#FDFBF7]/75 flex items-center justify-center text-[#80672D] active:bg-[#B89B55] transition-colors">
              <InstagramIcon className="w-4 h-4" />
            </span>
            <span className="text-[10px] tracking-[0.16em] uppercase text-[#80672D]">
              Instagram
            </span>
          </a>

          <a
            href={BOUTIQUE_INFO.mapShortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 text-[#2B2723]"
          >
            <span className="w-12 h-12 rounded-full border border-[#B89B55]/60 bg-[#FDFBF7]/75 flex items-center justify-center text-[#80672D] active:bg-[#B89B55] transition-colors">
              <Navigation className="w-4 h-4" strokeWidth={1.6} />
            </span>
            <span className="text-[10px] tracking-[0.16em] uppercase text-[#80672D]">
              Directions
            </span>
          </a>
        </div>

        {/* 4. Explore & Contact smooth accordions */}
        <div className="mt-7 border-t border-[#B89B55]/25">
          <MobileAccordion
            title="Explore"
            isOpen={openAccordion === 'explore'}
            onToggle={() => toggleAccordion('explore')}
          >
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <FooterLink
                    link={link}
                    isOnHome={isOnHome}
                    onHashClick={scrollToHash}
                    className="inline-flex items-center min-h-[44px] text-[#2B2723]/80 hover:text-[#80672D]"
                  />
                </li>
              ))}
            </ul>
          </MobileAccordion>

          <MobileAccordion
            title="Contact"
            isOpen={openAccordion === 'contact'}
            onToggle={() => toggleAccordion('contact')}
          >
            <ul className="space-y-2 text-[14px] text-[#2B2723]/80">
              <li>
                <a
                  href={BOUTIQUE_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 min-h-[44px]"
                >
                  <Phone className="w-4 h-4 text-[#80672D] shrink-0" strokeWidth={1.6} />
                  <span>{BOUTIQUE_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 py-1">
                <MapPin className="w-4 h-4 text-[#80672D] shrink-0 mt-0.5" strokeWidth={1.6} />
                <span className="leading-snug">{BOUTIQUE_INFO.address}</span>
              </li>
              {BOUTIQUE_INFO.instagramLinks.map((ig) => (
                <li key={ig.url}>
                  <a
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[44px]"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#80672D] shrink-0" />
                    <span>{ig.label}</span>
                  </a>
                </li>
              ))}
              {realHours.length > 0 ? (
                <li className="flex items-start gap-2.5 py-1">
                  <Clock className="w-4 h-4 text-[#80672D] shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    {realHours.map((h) => (
                      <p key={h.days}>
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              ) : (
                <li className="flex items-start gap-2.5 py-1 text-[13px] text-[#80672D]">
                  <Clock className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.6} />
                  <span>Call or WhatsApp to confirm today&apos;s boutique hours.</span>
                </li>
              )}
            </ul>
          </MobileAccordion>
        </div>

        {/* 5. Centred Copyright */}
        <div className="mt-7 text-center text-[11px] text-[#80672D] space-y-1">
          <p>© {currentYear} {BOUTIQUE_INFO.name}. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">
            Bapu Nagar · Bhilwara · Rajasthan
          </p>
        </div>
      </div>

      {/* Very faint large "NANAD BHABHI" wordmark across the bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden w-full leading-none text-center -mt-2 md:-mt-5 pb-1"
      >
        <p className="font-serif uppercase tracking-[0.12em] text-[#2B2723]/[0.055] whitespace-nowrap text-[clamp(2.6rem,11.2vw,10.5rem)] leading-[0.82]">
          Nanad Bhabhi
        </p>
      </div>
      </div>
    </motion.footer>
  );
}
