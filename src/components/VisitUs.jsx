import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import {
  BOUTIQUE_INFO,
  buildWhatsAppLink,
  isPlaceholderText,
} from '../data/boutiqueData';
import { WhatsAppIcon } from './Icons';

function getMapSizeKey() {
  if (typeof window === 'undefined') return 'ssr';
  const dpr = Math.round((window.devicePixelRatio || 1) * 100) / 100;
  const bucket = window.innerWidth >= 1024 ? 'desktop' : window.innerWidth >= 420 ? 'mobile-lg' : 'mobile-sm';
  return `${bucket}-dpr${dpr}`;
}

export default function VisitUs() {
  const pathRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [mapKey, setMapKey] = useState(getMapSizeKey);

  // Remount iframe cleanly if viewport breakpoint or devicePixelRatio changes
  // (prevents Google Maps from rendering a shrunk 1/dpr tile in the top-left corner).
  useEffect(() => {
    let timer = null;
    const scheduleSync = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setMapKey((prev) => {
          const next = getMapSizeKey();
          return next === prev ? prev : next;
        });
      }, 180);
    };

    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqDpr = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);

    window.addEventListener('resize', scheduleSync, { passive: true });
    window.addEventListener('orientationchange', scheduleSync, { passive: true });
    mqDesktop.addEventListener('change', scheduleSync);
    mqDpr.addEventListener('change', scheduleSync);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener('resize', scheduleSync);
      window.removeEventListener('orientationchange', scheduleSync);
      mqDesktop.removeEventListener('change', scheduleSync);
      mqDpr.removeEventListener('change', scheduleSync);
    };
  }, [mapKey]);

  const realHours = BOUTIQUE_INFO.hours.filter(
    (entry) => !isPlaceholderText(entry.time)
  );

  // Scroll-scrubbed dashed gold journey line leading down to the map pin
  const { scrollYProgress } = useScroll({
    target: pathRef,
    offset: ['start 0.92', 'end 0.55'],
  });
  const pathProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="visit"
      className="relative overflow-x-clip pb-16 md:pb-24"
      style={{
        background: 'linear-gradient(180deg, #F6F0E4 0%, #FDFBF7 22%, #FDFBF7 100%)',
      }}
    >
      {/* Diaries -> Visit Us Connector: Thin Dashed Gold Path + Bouncing Pin */}
      <div
        ref={pathRef}
        className="flex flex-col items-center justify-center pt-6 pb-8 md:pt-8 md:pb-10 px-5 text-center"
      >
        <svg
          viewBox="0 0 120 90"
          fill="none"
          aria-hidden="true"
          className="w-24 h-16 md:h-20 overflow-visible"
        >
          <path
            d="M60 2 C86 24, 34 52, 60 84"
            stroke="#B89B55"
            strokeOpacity="0.22"
            strokeWidth="1.2"
            strokeDasharray="4 5"
          />
          <motion.path
            d="M60 2 C86 24, 34 52, 60 84"
            stroke="#B89B55"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 5"
            style={
              shouldReduceMotion
                ? { pathLength: 1 }
                : { pathLength: pathProgress }
            }
          />
        </svg>

        <motion.span
          initial={shouldReduceMotion ? false : { y: -18, opacity: 0, scale: 0.72 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            type: 'spring',
            stiffness: 340,
            damping: 14,
            mass: 0.8,
            delay: 0.15,
          }}
          className="w-11 h-11 rounded-full bg-[#F6F0E4] border border-[#B89B55]/60 text-[#5A0F24] flex items-center justify-center shadow-[0_8px_22px_rgba(184,155,85,0.22)] -mt-1 will-change-transform"
        >
          <MapPin className="w-5 h-5" strokeWidth={1.6} />
        </motion.span>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-3 font-serif italic text-[22px] sm:text-[26px] md:text-[30px] text-[#2B2723]"
        >
          Come, see it in person
        </motion.p>
      </div>

      <div className="max-w-[75rem] mx-auto px-5 md:px-8">
        {/* Opacity-only reveal wrapper — NO scale or transform animations on the map or its parents */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Mobile & Tablet Heading (hidden on lg+ where it sits inside the split ivory panel) */}
          <div className="lg:hidden text-center mb-6">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#80672D] inline-flex items-center gap-2.5 mb-2">
              <span className="w-5 h-[1px] bg-[#B89B55]" />
              <span>Boutique Location</span>
              <span className="w-5 h-[1px] bg-[#B89B55]" />
            </p>
            <h2 className="font-serif text-[32px] leading-[1.08] text-[#2B2723]">
              Visit <span className="italic text-[#5A0F24]">Us</span>
            </h2>
            <p className="mt-2 text-[15px] text-[#2B2723]/75">
              Step into our boutique for personal styling and custom consultations.
            </p>
          </div>

          {/* Unified Single-Map Layout: Stacked on mobile (<1024px), 40/60 Split on desktop (>=1024px) */}
          <div className="flex flex-col-reverse lg:grid lg:grid-cols-10 lg:rounded-3xl lg:overflow-hidden lg:border lg:border-[#B89B55]/40 lg:bg-[#F6F0E4] lg:shadow-[0_20px_54px_rgba(43,39,35,0.08)]">
            {/* Details Panel (below map on mobile, left 40% on desktop) */}
            <div className="mt-5 lg:mt-0 lg:col-span-4 bg-[#F6F0E4] rounded-2xl lg:rounded-none border border-[#B89B55]/30 lg:border-0 lg:border-r lg:border-[#B89B55]/25 px-5 py-2 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="hidden lg:block">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#80672D] mb-2">
                    Boutique Location
                  </p>
                  <h2 className="font-serif text-[2.625rem] leading-[1.05] text-[#2B2723]">
                    Visit <span className="italic text-[#5A0F24]">Us</span>
                  </h2>
                  <p className="mt-2.5 text-[0.90625rem] leading-relaxed text-[#2B2723]/75">
                    Step into our boutique for personal styling and custom consultations.
                  </p>
                </div>

                {/* Clean rows with thin gold dividers */}
                <div className="lg:mt-6 lg:border-t lg:border-[#B89B55]/25 divide-y divide-[#B89B55]/25">
                  <div className="py-4 flex items-start gap-3.5 lg:gap-3">
                    <MapPin className="w-4 h-4 text-[#80672D] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Address
                      </p>
                      <p className="text-[14.5px] lg:text-[14px] leading-snug text-[#2B2723] mt-0.5">
                        {BOUTIQUE_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5 lg:gap-3">
                    <Phone className="w-4 h-4 text-[#80672D] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={BOUTIQUE_INFO.phoneHref}
                        className="inline-flex items-center min-h-[38px] lg:min-h-0 lg:block text-[14.5px] lg:text-[14px] text-[#2B2723] hover:text-[#80672D] transition-colors lg:mt-0.5"
                      >
                        {BOUTIQUE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="py-4 flex items-start gap-3.5 lg:gap-3">
                    <Clock className="w-4 h-4 text-[#80672D] shrink-0 mt-1" strokeWidth={1.6} />
                    <div>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Boutique Hours
                      </p>
                      {realHours.length > 0 ? (
                        <div className="mt-0.5 space-y-0.5 text-[14px] lg:text-[13.5px] text-[#2B2723]">
                          {realHours.map((entry) => (
                            <p key={entry.days}>
                              {entry.days}: {entry.time}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[14px] lg:text-[13.5px] text-[#2B2723]/75 mt-0.5 leading-snug">
                          Message or call to confirm today&apos;s boutique timings.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Bottom Buttons inside Ivory Panel */}
              <div className="hidden lg:grid grid-cols-2 gap-3 pt-4">
                <a
                  href={BOUTIQUE_INFO.mapShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-3 py-2.5 text-[10.5px] font-medium tracking-[0.16em] uppercase whitespace-nowrap transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 shrink-0" />
                  <span>Directions</span>
                </a>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#FDFBF7]/60 text-[#2B2723] px-3 py-2.5 text-[10.5px] font-medium tracking-[0.16em] uppercase whitespace-nowrap transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#80672D] shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Map Column (single iframe — 320px on mobile, 560px on desktop, nothing floating on top) */}
            <div className="lg:col-span-6 w-full">
              <div
                className="relative w-full h-[320px] lg:h-[35rem] overflow-hidden rounded-2xl lg:rounded-none border border-[#B89B55]/35 lg:border-0 bg-[#F6F0E4] shadow-[0_12px_30px_rgba(43,39,35,0.06)] lg:shadow-none"
                style={{ position: 'relative', width: '100%', overflow: 'hidden' }}
              >
                <iframe
                  key={mapKey}
                  title="NB – Nanad Bhabhi Location — A-1127, Bapu Nagar, Bhilwara"
                  src={BOUTIQUE_INFO.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  style={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    maxWidth: 'none',
                    border: 0,
                    display: 'block',
                  }}
                />
              </div>

              {/* Mobile: "Open in Google Maps" button right below the map */}
              <div className="mt-3.5 lg:hidden">
                <a
                  href={BOUTIQUE_INFO.mapShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B89B55]/70 bg-[#FDFBF7] hover:bg-[#F6F0E4] text-[#2B2723] px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[#80672D] shrink-0" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Full-Width Action Buttons */}
          <div className="mt-4 lg:hidden flex flex-col gap-3">
            <a
              href={BOUTIQUE_INFO.mapShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
            >
              <Navigation className="w-4 h-4 shrink-0" />
              <span>Get Directions</span>
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#F6F0E4] text-[#2B2723] px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#80672D] shrink-0" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Desktop: subtle "Open in Google Maps" link aligned below the map column */}
          <div className="hidden lg:grid grid-cols-10 mt-3">
            <div className="col-span-4" />
            <div className="col-span-6 flex justify-end">
              <a
                href={BOUTIQUE_INFO.mapShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#B89B55]/50 bg-[#FDFBF7] hover:bg-[#F6F0E4] text-[#2B2723] px-5 py-2 text-[10.5px] font-medium tracking-[0.18em] uppercase transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#80672D] shrink-0" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
