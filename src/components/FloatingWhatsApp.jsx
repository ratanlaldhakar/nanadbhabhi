import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { buildWhatsAppLink } from '../data/boutiqueData';
import { WhatsAppIcon } from './Icons';

/**
 * Floating WhatsApp button — desktop/tablet only (>=768px).
 * Automatically fades out when the footer is visible so it never covers footer links.
 */
export default function FloatingWhatsApp() {
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const footerEl =
      document.getElementById('site-footer') ||
      document.querySelector('footer');
    if (!footerEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setFooterVisible(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(footerEl);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{
        opacity: footerVisible ? 0 : 1,
        scale: footerVisible ? 0.92 : 1,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={footerVisible ? undefined : { scale: 1.06 }}
      whileTap={footerVisible ? undefined : { scale: 0.96 }}
      aria-label="Enquire on WhatsApp"
      aria-hidden={footerVisible}
      tabIndex={footerVisible ? -1 : 0}
      className={`hidden md:flex fixed bottom-10 right-11 lg:right-12 z-40 group items-center gap-2.5 rounded-full bg-[#B89B55] hover:bg-[#a98d49] text-[#2B2723] px-5 py-3.5 shadow-[0_12px_30px_rgba(43,39,35,0.2)] border border-[#FDFBF7]/70 transition-colors ${
        footerVisible ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      <WhatsAppIcon className="w-5 h-5 shrink-0" />
      <span className="text-xs font-medium tracking-[0.16em] uppercase">
        WhatsApp
      </span>
    </motion.a>
  );
}
