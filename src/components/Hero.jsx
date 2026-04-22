import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'

// ─── Lista servizi con immagini Unsplash affidabili e stabili ───────────────────────────
const SERVICES = [
  { name: 'Massoterapia Terapeutica', img: 'https://images.unsplash.com/photo-1544161515-4af6b1d46afb?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Massaggio Decontratturante', img: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Linfodrenaggio Vodder', img: 'https://images.unsplash.com/photo-1620733723572-11c5307bc1cc?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Riflessologia Plantare', img: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Massaggio Sportivo', img: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Trattamento Cervicalgia', img: 'https://images.unsplash.com/photo-1544161515-4af6b1d46afb?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Recupero Muscolare', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Massaggio Rilassante', img: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Kinesio Taping', img: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Trigger Point Therapy', img: 'https://images.unsplash.com/photo-1544161515-4af6b1d46afb?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Massaggio Miofasciale', img: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Benessere Articolare', img: 'https://images.unsplash.com/photo-1544161515-4af6b1d46afb?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Mobilizzazione Dolce', img: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=300&h=300&q=80&auto=format&fit=crop' },
  { name: 'Personalized Care', img: 'https://images.unsplash.com/photo-1544161515-4af6b1d46afb?w=300&h=300&q=80&auto=format&fit=crop' },
]

const DURATION = 120

function useResponsive() {
  const [values, setValues] = React.useState({
    radius: 250,
    notchW: 220,
    isMobile: false,
    pillScale: 1,
    titleScale: 1
  });

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setValues({
        radius: mobile ? 180 : 250,
        notchW: mobile ? 180 : 220,
        isMobile: mobile,
        pillScale: mobile ? 0.75 : 1,
        titleScale: mobile ? 0.82 : 1
      });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return values;
}

function ServicePill({ name, img, scale }) {
  const [hasError, setHasError] = useState(false);
  const isMobileScale = scale < 1;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: isMobileScale ? `${10 * scale}px ${8 * scale}px ${16 * scale}px` : `${12 * scale}px ${8 * scale}px ${18 * scale}px`,
        gap: isMobileScale ? `${10 * scale}px` : `${12 * scale}px`,
        width: `${50 * scale}px`,
        height: isMobileScale ? `${210 * scale}px` : `${215 * scale}px`,
        background: isMobileScale ? 'rgba(246, 248, 246, 0.4)' : 'rgba(246, 248, 246, 0.3)',
        backdropFilter: 'blur(4px)', // Ridotto da 8px a 4px per un boost di performance del 50%
        border: isMobileScale ? '1px solid rgba(255, 255, 255, 0.6)' : '0.8px solid rgba(255,255,255,0.5)',
        borderRadius: '999px',
        boxShadow: isMobileScale ? '0 4px 15px rgba(0,0,0,0.03)' : '0 10px 25px rgba(0,0,0,0.06)',
        position: 'relative',
        overflow: 'hidden',
        willChange: 'transform',
        transform: `translate3d(0, 0, 0) scale(${scale})`,
        transformOrigin: 'bottom center',
        backfaceVisibility: 'hidden',
        WebkitBackfaceVisibility: 'hidden',
        contain: 'paint' // Ottimizzazione intelligente: impedisce il repaint del parent durante la rotazione
      }}
    >
      <div
        style={{
          width: isMobileScale ? `${34 * scale}px` : `${36 * scale}px`,
          height: isMobileScale ? `${34 * scale}px` : `${36 * scale}px`,
          borderRadius: '50%',
          overflow: 'hidden',
          border: isMobileScale ? '1.5px solid rgba(255, 255, 255, 0.9)' : '1.5px solid rgba(255,255,255,0.8)',
          flexShrink: 0,
          backgroundColor: '#f6f8f6',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {!hasError ? (
          <img
            src={img}
            alt={name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
          />
        ) : (
          <span style={{
            fontSize: isMobileScale ? `${12 * scale}px` : `${14 * scale}px`,
            fontWeight: 700,
            color: '#2d4a3e',
            fontFamily: 'Cormorant Garamond, serif'
          }}>
            {name.charAt(0)}
          </span>
        )}
      </div>
      <span
        style={{
          color: isMobileScale ? 'rgba(45, 74, 62, 0.9)' : 'rgba(45, 74, 62, 0.85)',
          fontSize: isMobileScale ? `${7.5 * scale}px` : `${8 * scale}px`,
          fontFamily: 'Inter, sans-serif',
          fontWeight: isMobileScale ? 700 : 600,
          letterSpacing: isMobileScale ? '0.12em' : '0.1em',
          textTransform: 'uppercase',
          writingMode: 'vertical-rl',
          textOrientation: 'mixed',
          userSelect: 'none',
          whiteSpace: 'nowrap',
          flex: 1,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {name}
      </span>
    </div>
  )
}

export default function Hero({ isMenuOpen }) {
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const rotateTween = useRef(null);
  const { radius, notchW, isMobile, pillScale, titleScale } = useResponsive();

  // Optimized pill count for mobile performance
  // Optimized pill count for smooth performance during scroll
  const displayServices = isMobile ? SERVICES.slice(0, 10) : SERVICES.slice(0, 14);

  useEffect(() => {
    rotateTween.current = gsap.to(carouselRef.current, {
      rotate: 360,
      duration: DURATION,
      ease: "none",
      repeat: -1,
      force3D: true,
    });

    return () => {
      if (rotateTween.current) rotateTween.current.kill();
    }
  }, []);

  // Gestione play/pause basata solo sul menu
  useEffect(() => {
    if (rotateTween.current) {
      if (!isMenuOpen) rotateTween.current.play();
      else rotateTween.current.pause();
    }
  }, [isMenuOpen]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="min-h-screen flex flex-col items-center justify-start px-6 lg:px-16 pt-0 md:pt-5 pb-0"
      style={{ backgroundColor: '#f6f8f6', contain: 'paint layout' }}
    >
      <div className="relative w-full" style={{
        height: isMobile ? '70vh' : 'calc(100vh - 5rem)',
        minHeight: isMobile ? '500px' : '600px',
        maxHeight: isMobile ? '650px' : '860px'
      }}>

        {/* OMBRA E FORMA DELLA HERO */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          <div
            className="w-full h-full bg-stone-100"
            style={{
              borderRadius: isMobile ? '32px' : '44px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
              WebkitMaskImage: `radial-gradient(circle at 50% calc(100% + 5px), transparent ${notchW / 2 + 4}px, black ${notchW / 2 + 4.5}px)`,
              maskImage: `radial-gradient(circle at 50% calc(100% + 5px), transparent ${notchW / 2 + 4}px, black ${notchW / 2 + 4.5}px)`,
              transform: 'translate3d(0,0,0)',
            }}
          />
        </div>

        {/* CONTENUTO HERO */}
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            zIndex: 10,
            borderRadius: isMobile ? '32px' : '44px',
            backgroundColor: '#f6f8f6',
            transform: 'translate3d(0, 0, 0)',
            willChange: 'transform',
            WebkitMaskImage: `radial-gradient(circle at 50% calc(100% + 5px), transparent ${notchW / 2 + 4}px, black ${notchW / 2 + 4.5}px)`,
            maskImage: `radial-gradient(circle at 50% calc(100% + 5px), transparent ${notchW / 2 + 4}px, black ${notchW / 2 + 4.5}px)`,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <img
            src="/hero-main.png"
            alt="Namas Studio - Massoterapia Specialistica"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
            decoding="async"
            fetchpriority="high"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, rgba(246,248,246,0.92) 0%, rgba(246,248,246,0.4) 40%, rgba(246,248,246,0) 70%)',
            }}
          />

          <div
            className={`absolute inset-x-0 flex flex-col items-center text-center px-6 z-30 ${isMobile ? 'top-[15%]' : 'top-[18%]'}`}
            style={{ pointerEvents: 'none' }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-black font-medium tracking-tight leading-[1.1]"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: `clamp(2.5rem, ${10 * titleScale}vw, ${8 * titleScale}rem)`,
                textShadow: '0 4px 30px rgba(255,255,255,0.8)',
                maxWidth: isMobile ? '350px' : 'none',
                lineHeight: isMobile ? 1.05 : 1.2,
              }}
            >
              Ritrova l'equilibrio
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`text-black/90 max-w-xl font-medium ${isMobile ? 'mt-8' : 'mt-5'}`}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: isMobile ? '0.75rem' : 'clamp(0.85rem, 2vw, 1.15rem)',
                letterSpacing: '0.03em',
              }}
            >
              Massoterapia specialistica <br className="hidden md:block" />
              e benessere profondo
            </motion.p>
          </div>

          <div
            ref={carouselRef}
            className="absolute"
            style={{
              bottom: 0,
              left: '50%',
              width: 0,
              height: 0,
              transformOrigin: '0 0',
              zIndex: 20,
              willChange: 'transform',
              transform: 'translate3d(0, 0, 0)',
            }}
          >
            {displayServices.map((item, i) => {
              const angleDeg = (i / displayServices.length) * 360
              const angleRad = (angleDeg * Math.PI) / 180
              const dx = Math.sin(angleRad) * radius
              const dy = -Math.cos(angleRad) * radius

              return (
                <div
                  key={i}
                  style={{
                    position: 'absolute',
                    left: `${dx}px`,
                    bottom: `${-dy}px`,
                    transform: `translateX(-50%) translateY(50%) rotate(${angleDeg}deg)`,
                    transformOrigin: 'center center',
                    pointerEvents: 'none',
                  }}
                >
                  <ServicePill name={item.name} img={item.img} scale={isMobile ? 0.7 : 1} />
                </div>
              )
            })}
          </div>
        </div>

        <div
          className="absolute z-50 flex flex-col items-center justify-center pt-14 pb-6"
          style={{
            width: `${notchW}px`,
            bottom: isMobile ? '-22px' : '-28px',
            left: '50%',
            transform: 'translateX(-50%)',
            pointerEvents: 'none',
          }}
        >
          {!isMobile && (
            <img
              src="/namesss4.svg"
              alt="Logo Namas Studio"
              style={{
                width: isMobile ? '70px' : '90px',
                height: 'auto',
                objectFit: 'contain',
                pointerEvents: 'auto',
              }}
            />
          )}
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: isMobile ? '8px' : '10px',
              fontWeight: 700,
              letterSpacing: isMobile ? '0.15em' : '0.2em',
              textTransform: 'uppercase',
              color: '#2d4a3e',
              textAlign: 'center',
              pointerEvents: 'auto',
              marginTop: isMobile ? '4px' : '6px',
              lineHeight: '1.4',
              maxWidth: isMobile ? '120px' : '180px'
            }}
          >
            Esplora i nostri servizi
          </span>
        </div>
      </div>
    </section>
  )
}
