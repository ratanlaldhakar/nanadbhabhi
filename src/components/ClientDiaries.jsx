import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import {
  BOUTIQUE_INFO,
  CLIENT_DIARIES,
  isPlaceholderText,
} from '../data/boutiqueData';
import { InstagramIcon } from './Icons';

export default function ClientDiaries() {
  const [index, setIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const current = CLIENT_DIARIES[index];

  const prev = () =>
    setIndex((i) => (i - 1 + CLIENT_DIARIES.length) % CLIENT_DIARIES.length);
  const next = () => setIndex((i) => (i + 1) % CLIENT_DIARIES.length);

  return (
    <section
      id="diaries"
      className="relative z-10 bg-transparent overflow-x-clip"
    >
      {/* Soft arch-shaped top edge rising smoothly above Client Diaries */}
      <div className="relative w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-9 sm:h-12 md:h-16"
        >
          <path
            d="M0,72 L0,46 Q720,-22 1440,46 L1440,72 Z"
            fill="#F6F0E4"
          />
        </svg>
      </div>

      <div
        className="bg-[#F6F0E4] pt-6 pb-8 md:pt-10 md:pb-12"
        style={{ perspective: 1200 }}
      >
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 20, rotateX: 5 }
          }
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto px-5 md:px-8 lg:px-14 origin-bottom will-change-transform"
        >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-7 md:mb-12"
        >
          <p className="text-[11px] tracking-[0.28em] md:tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-2.5 md:mb-3">
            <span className="w-6 h-[1px] bg-[#B89B55]" />
            <span>Lookbook Stories</span>
            <span className="w-6 h-[1px] bg-[#B89B55]" />
          </p>
          <h2 className="font-serif text-[32px] md:text-[clamp(2.5rem,5vw,3.6rem)] leading-[1.08] text-[#2B2723]">
            Client Diaries
          </h2>
          <p className="mt-2 md:mt-3 text-[15px] md:text-base text-[#2B2723]/75">
            Real looks and moments styled at NB – Nanad Bhabhi.
          </p>
        </motion.div>

        {/* MOBILE (<768px): Swipeable scroll-snap portrait carousel */}
        <div className="md:hidden flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 -mx-5 px-5 pb-2">
          {CLIENT_DIARIES.map((item) => {
            const hasQuote = !isPlaceholderText(item.quote);
            const hasName = !isPlaceholderText(item.clientName);
            const hasOccasion = !isPlaceholderText(item.occasion);

            return (
              <article
                key={item.id}
                className="shrink-0 w-[80vw] max-w-[320px] snap-start bg-[#FDFBF7] rounded-2xl border border-[#B89B55]/30 overflow-hidden shadow-[0_12px_28px_rgba(43,39,35,0.06)] flex flex-col"
              >
                <div className="aspect-[4/5] bg-[#FDFBF7] overflow-hidden">
                  <img
                    src={item.image}
                    alt={hasName ? item.clientName : 'NB – Nanad Bhabhi Client Look'}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-5">
                  {hasQuote ? (
                    <p className="font-serif italic text-[18px] leading-snug text-[#2B2723]">
                      “{item.quote}”
                    </p>
                  ) : (
                    <p className="font-serif italic text-[17px] leading-snug text-[#2B2723]">
                      Styled with love at NB – Nanad Bhabhi
                    </p>
                  )}
                  <div className="mt-3 pt-3 border-t border-[#B89B55]/25 flex items-center justify-between gap-2">
                    <span className="text-[11px] tracking-[0.14em] uppercase text-[#80672D]">
                      {hasName ? item.clientName : 'NB Client Look'}
                      {hasOccasion ? ` · ${item.occasion}` : ''}
                    </span>
                    <a
                      href={BOUTIQUE_INFO.instagramLinks[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View more on Instagram"
                      className="text-[#80672D] p-1"
                    >
                      <InstagramIcon className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* DESKTOP (>=768px): Refined slider card (no placeholder text leaked) */}
        <div className="hidden md:block">
          <div className="relative bg-[#FDFBF7] rounded-2xl border border-[#B89B55]/30 shadow-[0_18px_45px_rgba(43,39,35,0.06)] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-12 items-stretch"
              >
                <div className="col-span-5 bg-[#FDFBF7] relative">
                  <img
                    src={current.image}
                    alt={
                      !isPlaceholderText(current.clientName)
                        ? current.clientName
                        : 'NB – Nanad Bhabhi client look'
                    }
                    loading="lazy"
                    className="w-full h-full min-h-[380px] object-cover object-center"
                  />
                </div>

                <div className="col-span-7 p-10 lg:p-12 flex flex-col justify-between">
                  <div>
                    <Quote className="w-8 h-8 text-[#B89B55]/70 mb-5" />
                    {!isPlaceholderText(current.quote) ? (
                      <p className="font-serif italic text-2xl lg:text-[26px] leading-relaxed text-[#2B2723]">
                        {current.quote}
                      </p>
                    ) : (
                      <p className="font-serif italic text-2xl lg:text-[26px] leading-relaxed text-[#2B2723]">
                        Share your NB – Nanad Bhabhi look with us on Instagram or
                        WhatsApp to be featured in our Client Diaries.
                      </p>
                    )}
                  </div>

                  <div className="mt-8 pt-6 border-t border-[#B89B55]/25 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-serif text-xl text-[#2B2723]">
                        {!isPlaceholderText(current.clientName)
                          ? current.clientName
                          : 'NB – Nanad Bhabhi'}
                      </p>
                      <p className="text-xs tracking-[0.14em] uppercase text-[#80672D] mt-0.5">
                        {!isPlaceholderText(current.occasion)
                          ? current.occasion
                          : BOUTIQUE_INFO.instagramLinks[0].label}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Previous client diary"
                        className="w-10 h-10 rounded-full border border-[#B89B55]/50 bg-[#FDFBF7] text-[#2B2723] hover:bg-[#B89B55] transition-colors flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        aria-label="Next client diary"
                        className="w-10 h-10 rounded-full border border-[#B89B55]/50 bg-[#FDFBF7] text-[#2B2723] hover:bg-[#B89B55] transition-colors flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {CLIENT_DIARIES.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View client diary ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === index
                    ? 'w-7 bg-[#B89B55]'
                    : 'w-2 bg-[#B89B55]/35 hover:bg-[#B89B55]/60'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
  );
}
