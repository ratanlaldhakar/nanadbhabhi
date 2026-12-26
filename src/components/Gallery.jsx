import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/boutiqueData';
import { useVideoOverlay } from '../context/VideoManagerContext';
import { useScrollLock } from '../context/SmoothScrollContext';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  // Pause and mute all videos and stop background scrolling while the gallery lightbox is open
  useVideoOverlay('gallery-lightbox', lightboxIndex !== null);
  useScrollLock('gallery-lightbox', lightboxIndex !== null);

  const activeItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  const showPrev = () =>
    setLightboxIndex((i) =>
      i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  const showNext = () =>
    setLightboxIndex((i) =>
      i === null ? null : (i + 1) % GALLERY_ITEMS.length
    );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex]);

  return (
    <section
      id="gallery"
      className="relative z-10 bg-transparent overflow-x-clip"
    >
      {/* Soft arch-shaped top edge sliding smoothly up from the marquee ribbon */}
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

      <div className="bg-[#F6F0E4] pt-6 pb-8 md:pt-10 md:pb-12">
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-14">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-2xl mx-auto mb-7 md:mb-12"
          >
            <p className="text-[11px] tracking-[0.28em] md:tracking-[0.32em] uppercase text-[#80672D] inline-flex items-center gap-3 mb-2.5 md:mb-3">
              <span className="w-6 h-[1px] bg-[#B89B55]" />
              <span>Lookbook</span>
              <span className="w-6 h-[1px] bg-[#B89B55]" />
            </p>
            <h2 className="font-serif text-[32px] md:text-[clamp(2.5rem,5vw,3.6rem)] leading-[1.08] text-[#2B2723]">
              Gallery
            </h2>
            <p className="mt-2 md:mt-3 text-[15px] md:text-base text-[#2B2723]/75">
              Swipe through our custom silhouettes, drapes, and festive creations.
            </p>
          </motion.div>

          {/* Horizontal snap carousel on mobile, masonry grid on desktop */}
          <div className="flex md:block md:columns-3 lg:columns-4 gap-3.5 md:gap-5 md:space-y-5 overflow-x-auto overflow-y-hidden md:overflow-visible no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0">
            {GALLERY_ITEMS.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                initial={shouldReduceMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 'some' }}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.55,
                      delay: shouldReduceMotion ? 0 : (idx % 4) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="shrink-0 w-[68vw] max-w-[280px] md:w-full md:max-w-none snap-start group relative block md:break-inside-avoid overflow-hidden rounded-2xl md:rounded-xl border border-[#B89B55]/20 bg-[#FDFBF7] text-left cursor-pointer"
              >
                <motion.div
                  variants={{
                    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
                    visible: {
                      clipPath: 'inset(0% 0% 0% 0%)',
                      transition: {
                        duration: 0.8,
                        delay: shouldReduceMotion ? 0 : (idx % 4) * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  className="w-full h-full"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-105 aspect-[3/4] ${
                      item.aspect === 'tall' ? 'md:aspect-[2/3]' : 'md:aspect-[4/5]'
                    }`}
                  />
                </motion.div>
                <div className="absolute inset-x-0 bottom-0 md:inset-0 bg-gradient-to-t from-[#2B2723]/65 via-[#2B2723]/15 md:via-transparent to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 md:p-4">
                  <span className="text-[9px] md:text-[10px] tracking-[0.2em] uppercase text-[#F6F0E4]/90">
                    {item.category}
                  </span>
                  <span className="font-serif text-[17px] md:text-lg text-[#FDFBF7] leading-tight">
                    {item.title}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-[#FDFBF7]/98 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FDFBF7] border border-[#B89B55]/50 text-[#2B2723] hover:bg-[#F6F0E4] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-2 sm:left-6 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FDFBF7]/92 border border-[#B89B55]/45 text-[#2B2723] hover:bg-[#F6F0E4] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.figure
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl max-h-[86vh] flex flex-col items-center px-10 sm:px-0"
            >
              <img
                src={activeItem.src}
                alt={activeItem.title}
                className="max-h-[72vh] w-auto object-contain rounded-xl border border-[#B89B55]/35 shadow-[0_24px_60px_rgba(43,39,35,0.14)]"
              />
              <figcaption className="mt-4 text-center">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#80672D]">
                  {activeItem.category}
                </p>
                <p className="font-serif text-xl sm:text-2xl text-[#2B2723] mt-0.5">
                  {activeItem.title}
                </p>
              </figcaption>
            </motion.figure>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-2 sm:right-6 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FDFBF7]/92 border border-[#B89B55]/45 text-[#2B2723] hover:bg-[#F6F0E4] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
