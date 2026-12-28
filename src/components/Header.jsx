import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { BOUTIQUE_INFO, NAV_LINKS, buildWhatsAppLink } from '../data/boutiqueData';
import { useVideoOverlay } from '../context/VideoManagerContext';
import { useScrollLock, useSmoothScroll } from '../context/SmoothScrollContext';
import { NAVBAR_SCROLL_OFFSET } from '../config/smoothScroll';
import { InstagramIcon, WhatsAppIcon } from './Icons';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bannerScrolled, setBannerScrolled] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(true);
  const lastScrollYRef = useRef(0);
  const location = useLocation();
  const navigate = useNavigate();
  const smoothScroll = useSmoothScroll();
  const isOnHome = location.pathname === '/';
  const isCollectionsPage = location.pathname === '/collections';
  const isProductPage = /^\/collections\/[^/]+/.test(location.pathname);
  const usesMobileFloatingButtons = isCollectionsPage || isProductPage;

  // Pause and mute all videos and stop background scrolling while mobile menu is open
  useVideoOverlay('mobile-menu', mobileOpen);
  useScrollLock('mobile-menu', mobileOpen);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      setBannerScrolled(y > 220);

      // Hide floating mobile /collections buttons on scroll down, show on scroll up
      if (y <= 160) {
        setButtonsVisible(true);
      } else if (y > lastScrollYRef.current + 6) {
        setButtonsVisible(false);
      } else if (y < lastScrollYRef.current - 6) {
        setButtonsVisible(true);
      }
      lastScrollYRef.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  const isActiveRoute = (link) =>
    link.isRoute && location.pathname.startsWith(link.to);

  const renderNavLink = (link, className, onClick) => {
    if (link.isRoute) {
      return (
        <Link key={link.label} to={link.to} onClick={onClick} className={className}>
          {link.label}
        </Link>
      );
    }
    if (isOnHome) {
      return (
        <a
          key={link.label}
          href={link.href}
          onClick={(e) => {
            e.preventDefault();
            onClick?.();
            smoothScroll?.scrollTo(link.href, { offset: NAVBAR_SCROLL_OFFSET });
          }}
          className={className}
        >
          {link.label}
        </a>
      );
    }
    return (
      <Link key={link.label} to={link.to} onClick={onClick} className={className}>
        {link.label}
      </Link>
    );
  };

  return (
    <>
      {/* MOBILE /collections & /collections/:slug ONLY: Floating Back, Logo/NB Pill & Menu buttons */}
      {usesMobileFloatingButtons && (
        <div
          className="md:hidden fixed inset-x-4 z-40 flex items-center justify-between pointer-events-none"
          style={{
            top: isProductPage
              ? 'max(22px, calc(env(safe-area-inset-top) + 12px))'
              : 'max(14px, env(safe-area-inset-top))',
          }}
        >
          {/* Top-left Back Button */}
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className={`pointer-events-auto ${isProductPage
                ? 'w-10 h-10 glass-warm text-[#2B2723]'
                : 'w-11 h-11 bg-[#FDFBF7]/72 backdrop-blur-md border border-[#B89B55]/45 text-[#2B2723] shadow-[0_6px_20px_rgba(43,39,35,0.12)]'
              } rounded-full flex items-center justify-center active:scale-95 transition-all duration-300 cursor-pointer ${buttonsVisible
                ? 'translate-y-0 opacity-100'
                : '-translate-y-16 opacity-0 pointer-events-none'
              }`}
          >
            <ArrowLeft className={isProductPage ? 'w-4 h-4' : 'w-[18px] h-[18px]'} strokeWidth={1.75} />
          </button>

          {/* Top-center: NB Logo on /collections OR small "NB" glass pill on /collections/:slug */}
          {isCollectionsPage ? (
            <Link
              to="/"
              aria-label="NB – Nanad Bhabhi Home"
              className={`pointer-events-auto transition-opacity duration-300 ${bannerScrolled ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
            >
              <img
                src={BOUTIQUE_INFO.logo}
                alt="NB monogram"
                className="h-8 w-auto object-contain drop-shadow-[0_2px_10px_rgba(253,251,247,0.9)]"
              />
            </Link>
          ) : (
            <Link
              to="/"
              aria-label="NB – Nanad Bhabhi Home"
              className={`pointer-events-auto inline-flex items-center justify-center active:scale-95 transition-all duration-300 ${buttonsVisible
                  ? 'translate-y-0 opacity-100'
                  : '-translate-y-16 opacity-0 pointer-events-none'
                }`}
            >
              <img
                src={BOUTIQUE_INFO.logo}
                alt="NB monogram"
                className="h-8 w-auto object-contain drop-shadow-[0_2px_10px_rgba(253,251,247,0.85)]"
              />
            </Link>
          )}

          {/* Top-right Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className={`pointer-events-auto ${isProductPage
                ? 'w-10 h-10 glass-warm text-[#2B2723]'
                : 'w-11 h-11 bg-[#FDFBF7]/72 backdrop-blur-md border border-[#B89B55]/45 text-[#2B2723] shadow-[0_6px_20px_rgba(43,39,35,0.12)]'
              } rounded-full flex items-center justify-center active:scale-95 transition-all duration-300 cursor-pointer ${buttonsVisible
                ? 'translate-y-0 opacity-100'
                : '-translate-y-16 opacity-0 pointer-events-none'
              }`}
          >
            <Menu className={isProductPage ? 'w-4 h-4' : 'w-[18px] h-[18px]'} strokeWidth={1.75} />
          </button>
        </div>
      )}

      <header
        className={`fixed z-40 transition-all duration-500 items-center top-3 inset-x-3.5 md:top-4 md:inset-x-6 lg:mx-auto lg:max-w-6xl h-14 md:h-[3.875rem] rounded-full backdrop-blur-md border border-[#B89B55]/35 ${
          usesMobileFloatingButtons ? 'hidden md:flex' : 'flex'
        } ${
          scrolled
            ? 'bg-[#FDFBF7]/80 shadow-[0_10px_34px_rgba(43,39,35,0.1)]'
            : 'bg-[#FDFBF7]/58 shadow-[0_8px_30px_rgba(43,39,35,0.07)]'
        }`}
      >
        <div className="w-full px-4 md:px-6 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => isOnHome && smoothScroll?.scrollTo(0)}
            className="flex items-center gap-2 md:gap-2.5 group shrink-0 min-h-[44px]"
            aria-label="NB – Nanad Bhabhi Home"
          >
            <img
              src={BOUTIQUE_INFO.logo}
              alt="NB monogram"
              className="h-7 md:h-10 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
            />
            <div className="leading-none">
              <span className="block font-serif text-[15px] md:text-lg tracking-[0.16em] md:tracking-[0.18em] text-[#2B2723] uppercase">
                Nanad Bhabhi
              </span>
              <span className="hidden md:block text-[11px] tracking-[0.26em] text-[#80672D] uppercase mt-0.5">
                Bhilwara
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const active = isActiveRoute(link);
              return renderNavLink(
                link,
                `text-[max(11px,0.75rem)] tracking-[0.2em] uppercase transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#B89B55] after:transition-all after:duration-300 ${
                  active
                    ? 'text-[#80672D] after:w-full'
                    : 'text-[#2B2723]/80 hover:text-[#80672D] after:w-0 hover:after:w-full'
                }`
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300 shadow-[0_6px_18px_rgba(184,155,85,0.28)]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>Enquire</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#2B2723] hover:bg-[#F6F0E4] transition-colors cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            data-lenis-prevent
            className="fixed inset-0 z-50 bg-[#FDFBF7] flex flex-col justify-between px-6 py-4 safe-bottom lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile menu"
          >
            {/* Top Bar inside Menu */}
            <div className="flex items-center justify-between h-12 shrink-0 border-b border-[#B89B55]/25 pb-3">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2"
              >
                <img
                  src={BOUTIQUE_INFO.logo}
                  alt="NB logo"
                  className="h-7 w-auto object-contain"
                />
                <span className="font-serif text-[15px] tracking-[0.16em] uppercase text-[#2B2723]">
                  Nanad Bhabhi
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-full text-[#2B2723] hover:bg-[#F6F0E4] cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Large Elegant Links */}
            <nav className="my-auto py-8 flex flex-col items-center text-center gap-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  className="w-full"
                >
                  {renderNavLink(
                    link,
                    `w-full py-3 font-serif text-[32px] leading-tight tracking-[0.04em] transition-colors min-h-[48px] flex items-center justify-center ${isActiveRoute(link)
                      ? 'text-[#5A0F24] italic'
                      : 'text-[#2B2723] hover:text-[#80672D]'
                    }`,
                    () => setMobileOpen(false)
                  )}
                </motion.div>
              ))}
            </nav>

            {/* Bottom Actions */}
            <div className="shrink-0 pt-5 border-t border-[#B89B55]/25 space-y-4">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-6 py-3.5 text-xs font-medium tracking-[0.18em] uppercase transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
              <div className="flex items-center justify-center gap-5 text-[11px] tracking-[0.14em] uppercase text-[#80672D]">
                {BOUTIQUE_INFO.instagramLinks.map((ig) => (
                  <a
                    key={ig.url}
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[44px]"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>{ig.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
