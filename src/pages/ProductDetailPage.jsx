import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Phone,
  Ruler,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BOUTIQUE_INFO,
  buildWhatsAppLink,
  cleanDescription,
  getProductBySlug,
  getRelatedProducts,
  isPlaceholderText,
  slugifyCategory,
} from '../data/boutiqueData';
import { useManagedVideo, useVideoOverlay } from '../context/VideoManagerContext';
import { useScrollLock } from '../context/SmoothScrollContext';
import { WhatsAppIcon } from '../components/Icons';

const ORDER_STEPS = [
  { icon: WhatsAppIcon, label: 'Enquire', sub: 'Message us' },
  { icon: Ruler, label: 'Measurements', sub: 'Custom fit' },
  { icon: Sparkles, label: 'Ready to wear', sub: 'With love' },
];

const COLOUR_SWATCH_MAP = [
  { match: 'teal', hex: '#0F6B6E' },
  { match: 'antique gold', hex: '#B89B55' },
  { match: 'pale gold', hex: '#E4D19E' },
  { match: 'gold', hex: '#C6A659' },
  { match: 'mustard', hex: '#D49B1A' },
  { match: 'marigold', hex: '#E5A21B' },
  { match: 'yellow', hex: '#E6B422' },
  { match: 'maroon', hex: '#5A0F24' },
  { match: 'mauve', hex: '#B28CB2' },
  { match: 'lavender', hex: '#B49FC4' },
  { match: 'powder blue', hex: '#9DBFD4' },
  { match: 'blue', hex: '#6F98B8' },
  { match: 'dusty rose', hex: '#C68899' },
  { match: 'rose', hex: '#C87E90' },
  { match: 'blush', hex: '#E8BCC4' },
  { match: 'pink', hex: '#DFA5B2' },
  { match: 'ivory', hex: '#F3ECE0' },
  { match: 'black', hex: '#23211E' },
  { match: 'green', hex: '#2E6A4E' },
  { match: 'red', hex: '#8E1B28' },
];

function extractColourSwatches(colourLabel) {
  if (!colourLabel) return [];
  const parts = colourLabel.split(/\s*(?:&|,|\/|\band\b)\s*/i).filter(Boolean);
  return parts
    .map((part) => {
      const lower = part.toLowerCase();
      const hit = COLOUR_SWATCH_MAP.find((entry) => lower.includes(entry.match));
      return hit ? { label: part.trim(), hex: hit.hex } : null;
    })
    .filter(Boolean);
}

function DetailVideo({ product, videoId, className = '' }) {
  const { videoRef, isMuted, shouldLoad, toggleMute } = useManagedVideo(videoId);

  return (
    <div className="relative w-full h-full bg-[#2B2723]">
      <video
        ref={videoRef}
        src={shouldLoad ? product.video : undefined}
        poster={product.image}
        loop
        muted
        playsInline
        preload="none"
        className={`w-full h-full object-cover object-top ${className}`}
      />
      <button
        type="button"
        onClick={toggleMute}
        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        className="absolute bottom-[230px] md:bottom-14 right-4 z-30 w-10 h-10 rounded-full glass-warm text-[#2B2723] flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#80672D]" />
        )}
      </button>
    </div>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [detailsSheetOpen, setDetailsSheetOpen] = useState(false);
  const [fullscreenIdx, setFullscreenIdx] = useState(null);
  const cardTouchStartY = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useVideoOverlay(
    'product-overlay',
    fullscreenIdx !== null || detailsSheetOpen
  );
  useScrollLock(
    'product-overlay',
    fullscreenIdx !== null || detailsSheetOpen
  );

  useEffect(() => {
    setActiveMediaIdx(0);
    setDetailsSheetOpen(false);
    setFullscreenIdx(null);
    document.title = product
      ? `${product.name} | NB – Nanad Bhabhi`
      : 'Piece Not Found | NB – Nanad Bhabhi';
  }, [slug, product]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setFullscreenIdx(null);
        setDetailsSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
    };
  }, [fullscreenIdx, detailsSheetOpen]);

  if (!product) {
    return (
      <section className="min-h-[75vh] bg-[#FDFBF7] flex items-center justify-center px-5 pt-28 pb-16 text-center">
        <div className="max-w-md">
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#80672D] mb-2">
            Not Found
          </p>
          <h1 className="font-serif text-[38px] text-[#2B2723]">
            This piece is unavailable
          </h1>
          <p className="mt-3 text-[15px] text-[#2B2723]/75">
            Explore our curated collection or message us on WhatsApp for custom
            requests.
          </p>
          <Link
            to="/collections"
            className="mt-7 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Collections</span>
          </Link>
        </div>
      </section>
    );
  }

  const mediaItems = [
    {
      type: 'image',
      src: product.image,
      position: product.imagePosition || 'object-[50%_15%]',
      label: 'Main view',
    },
    ...(product.secondaryImage
      ? [
          {
            type: 'image',
            src: product.secondaryImage,
            position: 'object-top',
            label: 'Alternate view',
          },
        ]
      : []),
    ...(product.video
      ? [
          {
            type: 'video',
            src: product.video,
            poster: product.image,
            label: 'Video preview',
          },
        ]
      : []),
  ];

  const imageOnlyItems = mediaItems.filter((m) => m.type === 'image');
  const activeMedia = mediaItems[activeMediaIdx] || mediaItems[0];
  const relatedProducts = getRelatedProducts(product, 4);
  const descText = cleanDescription(product.description);
  const hasFabric = product.fabric && !isPlaceholderText(product.fabric);
  const hasWork = product.work && !isPlaceholderText(product.work);
  const hasColours = product.colours && !isPlaceholderText(product.colours);
  const hasSizes = product.sizes && !isPlaceholderText(product.sizes);
  const colourSwatches = hasColours ? extractColourSwatches(product.colours) : [];

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/collections/${product.id}`
      : `/collections/${product.id}`;

  const whatsappMessage = `Namaste NB – Nanad Bhabhi, I would like to enquire about "${product.name}" (${product.category}).\n\nProduct link: ${pageUrl}\n\nPlease share customisation details and availability.`;

  const goPrevMedia = () => {
    setActiveMediaIdx((i) => (i > 0 ? i - 1 : mediaItems.length - 1));
  };
  const goNextMedia = () => {
    setActiveMediaIdx((i) => (i + 1) % mediaItems.length);
  };

  const openZoomForSrc = (src) => {
    const idx = imageOnlyItems.findIndex((i) => i.src === src);
    if (idx !== -1) setFullscreenIdx(idx);
  };

  const onCardTouchStart = (e) => {
    cardTouchStartY.current = e.touches[0]?.clientY ?? null;
  };
  const onCardTouchEnd = (e) => {
    if (cardTouchStartY.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? cardTouchStartY.current;
    if (cardTouchStartY.current - endY > 36) {
      setDetailsSheetOpen(true);
    }
    cardTouchStartY.current = null;
  };

  return (
    <div className="bg-[#FDFBF7] min-h-screen overflow-x-clip">
      {/* ==================== MOBILE (<768px) — Full-Screen Glassmorphism ==================== */}
      <div className="md:hidden">
        {/* 1. Full-screen 100svh photo/video with NO grey/white haze */}
        <section className="relative w-full h-[100svh] min-h-[560px] overflow-hidden bg-[#2B2723]">
          {/* Active Media */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`mob-story-${activeMediaIdx}`}
              initial={shouldReduceMotion ? false : { opacity: 0.7 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.7 }}
              transition={{ duration: 0.25 }}
              className="w-full h-full"
            >
              {activeMedia.type === 'video' ? (
                <DetailVideo product={product} videoId={`detail-mob-${product.id}`} />
              ) : (
                <img
                  src={activeMedia.src}
                  alt={`${product.name} — ${activeMedia.label}`}
                  className={`w-full h-full object-cover ${activeMedia.position}`}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Soft dark gradient ONLY at the very bottom for glass legibility */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(180deg, rgba(43,39,35,0) 0%, rgba(43,39,35,0.45) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Story-style progress bars for multiple photos */}
          {mediaItems.length > 1 && (
            <div
              className="absolute inset-x-4 z-30 flex items-center gap-1.5 pointer-events-none"
              style={{ top: 'max(10px, env(safe-area-inset-top))' }}
            >
              {mediaItems.map((_, idx) => (
                <span
                  key={idx}
                  className="flex-1 h-[2px] rounded-full bg-white/40 overflow-hidden"
                >
                  <span
                    className={`block h-full bg-white rounded-full transition-all duration-300 ${
                      idx <= activeMediaIdx ? 'w-full' : 'w-0'
                    }`}
                  />
                </span>
              ))}
            </div>
          )}

          {/* Tap zones: left = prev photo, right = next photo, tap center zooms image */}
          {mediaItems.length > 1 && (
            <div className="absolute inset-x-0 top-20 bottom-[260px] z-10 flex">
              <button
                type="button"
                onClick={goPrevMedia}
                aria-label="Previous photo"
                className="w-[30%] h-full cursor-pointer focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  activeMedia.type === 'image' && openZoomForSrc(activeMedia.src)
                }
                aria-label="Zoom photo"
                className="flex-1 h-full cursor-zoom-in focus:outline-none"
              />
              <button
                type="button"
                onClick={goNextMedia}
                aria-label="Next photo"
                className="w-[30%] h-full cursor-pointer focus:outline-none"
              />
            </div>
          )}

          {mediaItems.length === 1 && activeMedia.type === 'image' && (
            <button
              type="button"
              onClick={() => openZoomForSrc(activeMedia.src)}
              aria-label="Zoom photo"
              className="absolute inset-x-0 top-20 bottom-[260px] z-10 cursor-zoom-in focus:outline-none"
            />
          )}

          {/* Floating Bottom Area (compact, under 32% of screen height so face is never covered) */}
          <div
            className="absolute inset-x-4 z-20 flex flex-col gap-2.5"
            style={{ bottom: 'max(16px, env(safe-area-inset-bottom))' }}
          >
            {/* Small glass chips above the card */}
            <div className="flex items-center gap-2">
              <span className="glass-warm rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#2B2723]">
                Made to Order
              </span>
              <span className="glass-warm rounded-full px-3 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#2B2723]">
                Custom Fit
              </span>
            </div>

            {/* Floating Glass Card (16px margin via inset-x-4, 24px radius, swipe up opens sheet) */}
            <div
              onTouchStart={onCardTouchStart}
              onTouchEnd={onCardTouchEnd}
              className="glass-warm rounded-[24px] p-4 text-[#2B2723]"
            >
              {/* Category + Colour Swatches */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#5A0F24]">
                  {product.category}
                </span>
                {colourSwatches.length > 0 && (
                  <span className="inline-flex items-center gap-1" aria-label={product.colours}>
                    {colourSwatches.map((sw) => (
                      <span
                        key={sw.label}
                        className="w-3.5 h-3.5 rounded-full border border-white/80 shadow-sm"
                        style={{ backgroundColor: sw.hex }}
                      />
                    ))}
                  </span>
                )}
              </div>

              {/* Serif Product Name (26px) */}
              <h1 className="mt-1 font-serif text-[26px] leading-[1.12] text-[#2B2723] line-clamp-2">
                {product.name}
              </h1>

              {/* Action Row: View details + Enquire on WhatsApp + Round Call */}
              <div className="mt-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDetailsSheetOpen(true)}
                  className="shrink-0 h-[44px] inline-flex items-center gap-1 rounded-full bg-white/55 border border-white/75 px-3.5 text-[10.5px] font-medium tracking-[0.12em] uppercase text-[#2B2723] active:scale-95 transition-transform cursor-pointer"
                >
                  <ChevronUp className="w-3.5 h-3.5 text-[#80672D]" />
                  <span>View details</span>
                </button>

                <a
                  href={buildWhatsAppLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-3 text-[10px] font-medium tracking-[0.1em] uppercase whitespace-nowrap shadow-[0_6px_18px_rgba(184,155,85,0.3)] active:scale-95 transition-transform"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={BOUTIQUE_INFO.phoneHref}
                  aria-label={`Call ${BOUTIQUE_INFO.phoneDisplay}`}
                  className="shrink-0 w-[44px] h-[44px] rounded-full bg-white/55 border border-white/75 text-[#80672D] flex items-center justify-center active:scale-95 transition-transform"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.7} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Glass Bottom Sheet (swipe down or tap outside to close) */}
        <AnimatePresence>
          {detailsSheetOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDetailsSheetOpen(false)}
              className="fixed inset-0 z-50 bg-[#2B2723]/35 flex items-end"
              role="dialog"
              aria-modal="true"
              aria-label="Product details"
            >
              <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.45 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 90 || info.velocity.y > 400) {
                    setDetailsSheetOpen(false);
                  }
                }}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 32, stiffness: 310 }}
                onClick={(e) => e.stopPropagation()}
                data-lenis-prevent
                className="glass-warm-sheet w-full max-h-[82svh] overflow-y-auto rounded-t-[28px] px-5 pt-3 pb-8 safe-bottom text-[#2B2723]"
              >
                <div
                  className="mx-auto w-10 h-1 rounded-full bg-[#B89B55]/65 mb-4"
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#5A0F24]">
                      {product.category}
                    </p>
                    <h2 className="mt-1 font-serif text-[26px] leading-tight text-[#2B2723]">
                      {product.name}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailsSheetOpen(false)}
                    aria-label="Close details"
                    className="w-10 h-10 shrink-0 rounded-full bg-white/60 border border-white/80 text-[#2B2723] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {descText && (
                  <p className="mt-3.5 text-[14.5px] leading-relaxed text-[#2B2723]/82">
                    {descText}
                  </p>
                )}

                <dl className="mt-5 border-y border-[#B89B55]/30 divide-y divide-[#B89B55]/25 text-[14px]">
                  {hasColours && (
                    <div className="py-3 flex items-center justify-between gap-3">
                      <dt className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Colours
                      </dt>
                      <dd className="flex items-center gap-2 text-right">
                        {colourSwatches.length > 0 && (
                          <span className="inline-flex items-center gap-1" aria-hidden="true">
                            {colourSwatches.map((sw) => (
                              <span
                                key={sw.label}
                                className="w-3.5 h-3.5 rounded-full border border-[#B89B55]/50"
                                style={{ backgroundColor: sw.hex }}
                              />
                            ))}
                          </span>
                        )}
                        <span>{product.colours}</span>
                      </dd>
                    </div>
                  )}
                  {hasSizes && (
                    <div className="py-3 flex items-center justify-between gap-3">
                      <dt className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Sizes
                      </dt>
                      <dd className="text-right">{product.sizes}</dd>
                    </div>
                  )}
                  {hasFabric && (
                    <div className="py-3 flex items-center justify-between gap-3">
                      <dt className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Fabric
                      </dt>
                      <dd className="text-right">{product.fabric}</dd>
                    </div>
                  )}
                  {hasWork && (
                    <div className="py-3 flex items-center justify-between gap-3">
                      <dt className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                        Work
                      </dt>
                      <dd className="text-right">{product.work}</dd>
                    </div>
                  )}
                </dl>

                {/* Order steps */}
                <div className="mt-5 grid grid-cols-3 divide-x divide-[#B89B55]/25 text-center">
                  {ORDER_STEPS.map(({ icon: Icon, label, sub }) => (
                    <div key={label} className="px-1.5 flex flex-col items-center">
                      <Icon className="w-4 h-4 text-[#80672D] mb-1" />
                      <p className="font-serif text-[14px] leading-tight text-[#2B2723]">
                        {label}
                      </p>
                      <p className="text-[10px] text-[#80672D] mt-0.5">{sub}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ==================== DESKTOP (>=768px) — UNCHANGED ==================== */}
      <div className="hidden md:flex min-h-[calc(100vh-20px)] pt-24 pb-10 items-center">
        <div className="max-w-[85rem] mx-auto w-full px-8 lg:px-14 grid grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex items-start gap-4 lg:gap-5 justify-center"
          >
            {mediaItems.length > 1 && (
              <div className="flex flex-col gap-3 shrink-0 pt-6">
                {mediaItems.map((item, idx) => (
                  <button
                    key={`desk-thumb-${item.type}-${idx}`}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    aria-label={`View ${item.label}`}
                    className={`relative w-[4.25rem] lg:w-[4.75rem] aspect-[3/4] overflow-hidden rounded-lg bg-[#F6F0E4] transition-all cursor-pointer ${
                      idx === activeMediaIdx
                        ? 'ring-2 ring-[#B89B55] ring-offset-2 ring-offset-[#FDFBF7]'
                        : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.type === 'video' ? item.poster : item.src}
                      alt=""
                      className={`w-full h-full object-cover ${
                        item.type === 'video' ? 'object-top' : item.position
                      }`}
                    />
                    {item.type === 'video' && (
                      <span className="absolute inset-0 bg-[#2B2723]/25 flex items-center justify-center text-[8px] tracking-[0.14em] uppercase text-[#FDFBF7] font-medium">
                        Video
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}

            <div className="relative flex-1 max-w-[28.75rem] max-h-[80vh] aspect-[3/4] overflow-hidden rounded-t-[15rem] rounded-b-md bg-[#F6F0E4] shadow-[0_20px_54px_rgba(43,39,35,0.08)]">
              {activeMedia.type === 'video' ? (
                <DetailVideo product={product} videoId={`detail-desk-${product.id}`} />
              ) : (
                <button
                  type="button"
                  onClick={() => openZoomForSrc(activeMedia.src)}
                  aria-label="Open full-screen zoom view"
                  className="block w-full h-full cursor-zoom-in focus:outline-none group"
                >
                  <img
                    src={activeMedia.src}
                    alt={`${product.name} — ${activeMedia.label}`}
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${activeMedia.position}`}
                  />
                </button>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-6 flex flex-col justify-center"
          >
            <nav
              aria-label="Breadcrumb"
              className="text-[11px] tracking-[0.2em] uppercase text-[#80672D] flex flex-wrap items-center gap-2 mb-4"
            >
              <Link to="/" className="hover:text-[#2B2723] transition-colors">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link to="/collections" className="hover:text-[#2B2723] transition-colors">
                Collections
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                to={`/collections?category=${slugifyCategory(product.category)}`}
                className="hover:text-[#2B2723] transition-colors"
              >
                {product.category}
              </Link>
            </nav>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="rounded-full bg-[#F6F0E4] border border-[#B89B55]/35 px-3.5 py-1 text-[10px] tracking-[0.2em] uppercase text-[#5A0F24]">
                {product.category}
              </span>
              {product.tags
                ?.filter((t) => t !== product.category)
                .map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#B89B55]/25 px-3.5 py-1 text-[10px] tracking-[0.18em] uppercase text-[#80672D]"
                  >
                    {tag}
                  </span>
                ))}
            </div>

            <h1 className="font-serif text-[2.5rem] lg:text-[3.125rem] leading-[1.06] text-[#2B2723]">
              {product.name}
            </h1>

            {descText && (
              <p className="mt-4 text-[1rem] leading-[1.65] text-[#2B2723]/80 max-w-xl">
                {descText}
              </p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-3.5 max-w-lg">
              {hasColours && (
                <div className="rounded-xl bg-[#F6F0E4]/80 border border-[#B89B55]/25 p-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                    Colours
                  </p>
                  <p className="mt-1 text-[14px] text-[#2B2723] leading-snug">
                    {product.colours}
                  </p>
                </div>
              )}
              {hasSizes && (
                <div className="rounded-xl bg-[#F6F0E4]/80 border border-[#B89B55]/25 p-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                    Sizes
                  </p>
                  <p className="mt-1 text-[14px] text-[#2B2723] leading-snug">
                    {product.sizes}
                  </p>
                </div>
              )}
              {hasFabric && (
                <div className="rounded-xl bg-[#F6F0E4]/80 border border-[#B89B55]/25 p-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                    Fabric
                  </p>
                  <p className="mt-1 text-[14px] text-[#2B2723] leading-snug">
                    {product.fabric}
                  </p>
                </div>
              )}
              {hasWork && (
                <div className="rounded-xl bg-[#F6F0E4]/80 border border-[#B89B55]/25 p-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                    Work
                  </p>
                  <p className="mt-1 text-[14px] text-[#2B2723] leading-snug">
                    {product.work}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-7 flex items-center gap-3.5 max-w-lg">
              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-h-[50px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-all shadow-[0_10px_26px_rgba(184,155,85,0.28)] whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
              <a
                href={BOUTIQUE_INFO.phoneHref}
                className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B89B55] bg-[#FDFBF7] hover:bg-[#F6F0E4] text-[#2B2723] px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#80672D] shrink-0" strokeWidth={1.6} />
                <span>Call</span>
              </a>
            </div>

            <div className="mt-7 pt-6 border-t border-[#B89B55]/25 grid grid-cols-3 divide-x divide-[#B89B55]/25 max-w-lg">
              {ORDER_STEPS.map(({ icon: Icon, label, sub }, idx) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 ${
                    idx === 0 ? 'pr-3' : idx === 1 ? 'px-3' : 'pl-3'
                  }`}
                >
                  <Icon className="w-4 h-4 text-[#80672D] shrink-0" />
                  <div className="min-w-0">
                    <p className="font-serif text-[15px] leading-tight text-[#2B2723] whitespace-nowrap">
                      {label}
                    </p>
                    <p className="text-[10.5px] text-[#80672D]">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ==================== YOU MAY ALSO LIKE ==================== */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F6F0E4] border-t border-[#B89B55]/20 pt-12 pb-16 md:py-20 overflow-x-clip">
          <div className="max-w-[85rem] mx-auto px-4 md:px-8 lg:px-14">
            <h2 className="font-serif text-[28px] md:text-[2.625rem] text-[#2B2723] text-center mb-7 md:mb-12">
              You May Also <span className="italic text-[#5A0F24]">Like</span>
            </h2>

            {/* Mobile: Swipe cards with glass name labels */}
            <div className="md:hidden flex gap-3.5 overflow-x-auto overflow-y-hidden no-scrollbar snap-x snap-mandatory -mx-4 px-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/collections/${item.id}`}
                  className="shrink-0 w-[62vw] max-w-[250px] snap-start relative block aspect-[3/4] overflow-hidden rounded-[20px] bg-[#FDFBF7] active:scale-[0.98] transition-transform"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className={`w-full h-full object-cover ${
                      item.imagePosition || 'object-top'
                    }`}
                  />
                  <div className="absolute inset-x-2.5 bottom-2.5 glass-warm rounded-2xl px-3 py-2">
                    <p className="text-[9px] tracking-[0.18em] uppercase text-[#5A0F24]">
                      {item.category}
                    </p>
                    <h3 className="font-serif text-[15px] leading-snug text-[#2B2723] line-clamp-1">
                      {item.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>

            {/* Desktop: 4-col grid unchanged */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-7">
              {relatedProducts.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={shouldReduceMotion ? false : { y: 12 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : (idx % 4) * 0.06,
                  }}
                >
                  <Link
                    to={`/collections/${item.id}`}
                    className="group block"
                  >
                    <div className="overflow-hidden rounded-t-[150px] rounded-b-sm bg-[#FDFBF7] aspect-[3/4]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                          item.imagePosition || 'object-top'
                        }`}
                      />
                    </div>
                    <p className="mt-2.5 text-[10px] tracking-[0.2em] uppercase text-[#80672D]">
                      {item.category}
                    </p>
                    <h3 className="mt-0.5 font-serif text-[20px] leading-snug text-[#2B2723] group-hover:text-[#80672D] transition-colors line-clamp-2">
                      {item.name}
                    </h3>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== FULL-SCREEN PHOTO ZOOM LIGHTBOX ==================== */}
      <AnimatePresence>
        {fullscreenIdx !== null && imageOnlyItems[fullscreenIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenIdx(null)}
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-[#FDFBF7]/98 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Full-screen product photo"
          >
            <button
              type="button"
              onClick={() => setFullscreenIdx(null)}
              aria-label="Close zoom view"
              className="absolute top-4 right-4 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FDFBF7] border border-[#B89B55]/50 text-[#2B2723] flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {imageOnlyItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFullscreenIdx(
                      (i) => (i - 1 + imageOnlyItems.length) % imageOnlyItems.length
                    );
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FDFBF7]/90 border border-[#B89B55]/45 text-[#2B2723] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFullscreenIdx((i) => (i + 1) % imageOnlyItems.length);
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 z-20 min-w-[44px] min-h-[44px] rounded-full bg-[#FDFBF7]/90 border border-[#B89B55]/45 text-[#2B2723] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.img
              key={imageOnlyItems[fullscreenIdx].src}
              src={imageOnlyItems[fullscreenIdx].src}
              alt={product.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88svh] max-w-[92vw] w-auto object-contain rounded-xl shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
