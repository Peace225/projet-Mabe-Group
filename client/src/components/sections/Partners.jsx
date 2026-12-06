import React, { useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";

// Assurez-vous que ces fichiers existent bien dans : public/images/partners/
const partnersData = [
  { id: 1, fileName: "lightenergy.png", alt: "Light Energy" },
  { id: 2, fileName: "logo.png", alt: "Logo Groupe" },
  { id: 3, fileName: "ngia.png", alt: "NGIA" },
  { id: 4, fileName: "rupac.png", alt: "Rupac" },
  { id: 5, fileName: "digital.jpg", alt: "Digital Partner" },
  { id: 6, fileName: "invest.jpg", alt: "Invest In Bangui" },
  { id: 7, fileName: "akouni.jpg", alt: "Akouni Partners" },
  { id: 8, fileName: "fip.jpg", alt: "FIP Partners" },
];

// Courbe d'animation haute couture (Cinéma / Luxe)
const luxuryEase = [0.16, 1, 0.3, 1];

function PartnerCard({ partner }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.05,
        transition: { duration: 0.35, ease: luxuryEase },
      }}
      whileTap={{
        scale: 0.96,
        y: -2,
        transition: { duration: 0.15 },
      }}
      className="relative mx-3 sm:mx-5 md:mx-6 w-40 h-26 sm:w-48 sm:h-30 md:w-56 md:h-36 bg-white/95 backdrop-blur-md border border-[#1A1A1A]/10 rounded-lg sm:rounded-md shadow-[0_8px_28px_rgba(0,0,0,0.04)] flex items-center justify-center p-4 sm:p-6 md:p-7 opacity-95 hover:opacity-100 active:opacity-100 hover:border-[#C9A227]/75 active:border-[#C9A227]/75 hover:shadow-[0_22px_45px_rgba(201,162,39,0.2)] transition-colors duration-500 cursor-pointer group overflow-hidden shrink-0"
    >
      {/* Reflet lumineux diagonal (Shimmer) au survol ou au toucher */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full group-active:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent pointer-events-none" />

      {/* Aura interne dorée */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_center,rgba(201,162,39,0.1)_0%,transparent_72%)] pointer-events-none" />

      {/* Coins décoratifs dorés */}
      <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#C9A227] opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />
      <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#C9A227] opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity duration-300" />

      {/* Logo haute opacité et netteté */}
      <img
        src={`/images/partners/${partner.fileName}`}
        alt={partner.alt}
        loading="lazy"
        className="max-h-11 sm:max-h-14 md:max-h-16 w-auto object-contain opacity-95 group-hover:opacity-100 contrast-105 group-hover:contrast-115 transition-all duration-500 transform group-hover:scale-110 group-active:scale-105 relative z-10 pointer-events-none"
        onError={(e) => {
          e.target.style.display = "none";
        }}
      />
    </motion.div>
  );
}

export default function Partners() {
  const sectionRef = useRef(null);
  const [isInteracting, setIsInteracting] = useState(false);

  // Triple duplication pour une boucle infinie fluide
  const items = [...partnersData, ...partnersData, ...partnersData];

  const baseX = useMotionValue(0);
  const currentVelocity = useRef(-0.048);

  // Parallaxe liée au scroll de la page
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const glowY = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const gridY = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  const trackParallaxX = useTransform(scrollYProgress, [0, 1], [30, -30]);

  useAnimationFrame((t, delta) => {
    const targetVelocity = isInteracting ? -0.01 : -0.048;
    // Décélération et reprise fluides par interpolation (lerp)
    currentVelocity.current += (targetVelocity - currentVelocity.current) * 0.08;

    let nextX = baseX.get() + currentVelocity.current * (delta / 16);

    if (nextX <= -33.3333) {
      nextX = 0;
    }
    baseX.set(nextX);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  // Particules dorées flottantes
  const particles = [
    { top: "22%", left: "14%", size: 4, duration: 6, delay: 0 },
    { top: "72%", left: "26%", size: 3, duration: 8, delay: 1.4 },
    { top: "28%", left: "78%", size: 5, duration: 7, delay: 0.7 },
    { top: "76%", left: "86%", size: 3, duration: 9, delay: 2.1 },
    { top: "48%", left: "52%", size: 4, duration: 6.5, delay: 1 },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 md:py-32 bg-[#FCFAF6] overflow-hidden relative border-t border-[#1A1A1A]/5 select-none"
    >
      {/* Grille architecturale avec parallaxe au scroll */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage: `radial-gradient(#1A1A1A 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
      />

      {/* Particules dorées flottantes */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -24, 0],
            opacity: [0.15, 0.55, 0.15],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          style={{
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
          }}
          className="absolute rounded-full bg-[#C9A227] pointer-events-none blur-[0.5px]"
        />
      ))}

      {/* Halo lumineux respirant avec parallaxe */}
      <motion.div
        style={{ y: glowY }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[550px] md:w-[780px] h-[220px] md:h-[340px] bg-gradient-to-r from-[#C9A227]/15 via-[#E5C158]/20 to-[#C9A227]/15 blur-[90px] md:blur-[120px] rounded-full pointer-events-none"
      />

      {/* En-tête Motion Design Responsive */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center mb-12 sm:mb-16 md:mb-20 relative z-10">
        <div className="overflow-hidden mb-3 sm:mb-4">
          <motion.span
            initial={{ y: "100%", opacity: 0, letterSpacing: "0.15em" }}
            whileInView={{ y: "0%", opacity: 1, letterSpacing: "0.35em" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, ease: luxuryEase }}
            className="text-[#C9A227] text-[9px] sm:text-[10px] font-bold uppercase block font-sans"
          >
            Réseau & Synergie
          </motion.span>
        </div>

        <div className="overflow-hidden py-1">
          <motion.h2
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1, delay: 0.12, ease: luxuryEase }}
            className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tighter text-[#1A1A1A] font-sans leading-[1.1]"
          >
            Nos Partenaires{" "}
            <span className="block sm:inline text-[#C9A227] font-light italic mt-1 sm:mt-0">
              & Alliances
            </span>
          </motion.h2>
        </div>

        {/* Séparateur géométrique animé */}
        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: luxuryEase }}
            className="h-[1px] w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C9A227] origin-right"
          />
          <motion.div
            initial={{ scale: 0, rotate: 45 }}
            whileInView={{ scale: 1, rotate: 45 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.45, ease: luxuryEase }}
            className="w-1.5 h-1.5 bg-[#C9A227]"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3, ease: luxuryEase }}
            className="h-[1px] w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C9A227] origin-left"
          />
        </div>
      </div>

      {/* Piste unique de défilement infini (Souris + Tactile Mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.35, ease: luxuryEase }}
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onTouchStart={() => setIsInteracting(true)}
        onTouchEnd={() => setIsInteracting(false)}
        className="relative w-full overflow-hidden py-6 sm:py-8 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] md:[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        <motion.div style={{ x: trackParallaxX }} className="w-full">
          <motion.div style={{ x }} className="flex w-max will-change-transform">
            {items.map((partner, index) => (
              <PartnerCard key={`${partner.id}-${index}`} partner={partner} />
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}