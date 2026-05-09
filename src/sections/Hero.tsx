"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowDown, MapPin, Calendar, Briefcase } from "lucide-react";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-title-line",
        { y: 120, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.12 }
      )
        .fromTo(
          ".hero-subtitle",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ".hero-stats",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta",
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6 },
          "-=0.3"
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
          "-=0.2"
        );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Construction Site"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(28,28,28,0.75) 0%, rgba(28,28,28,0.6) 40%, rgba(28,28,28,0.8) 100%)",
          }}
        />
        {/* Red accent gradient */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(192,57,43,0.5) 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Small label */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-[3px] uppercase bg-meganuel-red/20 text-white border border-meganuel-red/30 backdrop-blur-sm">
            <Briefcase size={14} />
            Construction & Renovation Excellence
          </span>
        </div>

        {/* Main Title */}
        <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl text-white uppercase leading-[0.9] tracking-tight mb-6">
          <span className="hero-title-line block overflow-hidden">
            <span className="block">Building</span>
          </span>
          <span className="hero-title-line block overflow-hidden">
            <span className="block text-meganuel-red">Nigeria&apos;s</span>
          </span>
          <span className="hero-title-line block overflow-hidden">
            <span className="block">Future</span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Since 2008, Meganuel Consortium has been transforming skylines and
          communities across Nigeria with world-class construction and renovation
          services.
        </p>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-10">
          <div className="hero-stats flex items-center gap-3 text-white/80">
            <Calendar size={18} className="text-meganuel-red" />
            <div className="text-left">
              <div className="font-display font-bold text-xl sm:text-2xl">16+</div>
              <div className="text-[10px] uppercase tracking-[2px] text-white/50">
                Years Active
              </div>
            </div>
          </div>
          <div className="hero-stats flex items-center gap-3 text-white/80">
            <Briefcase size={18} className="text-meganuel-red" />
            <div className="text-left">
              <div className="font-display font-bold text-xl sm:text-2xl">150+</div>
              <div className="text-[10px] uppercase tracking-[2px] text-white/50">
                Projects Done
              </div>
            </div>
          </div>
          <div className="hero-stats flex items-center gap-3 text-white/80">
            <MapPin size={18} className="text-meganuel-red" />
            <div className="text-left">
              <div className="font-display font-bold text-xl sm:text-2xl">Lagos</div>
              <div className="text-[10px] uppercase tracking-[2px] text-white/50">
                Nigeria
              </div>
            </div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="hero-cta flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-meganuel-red hover:bg-meganuel-red-bright text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-meganuel-red/30"
          >
            View Our Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/20 backdrop-blur-sm transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[3px]">Scroll</span>
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </div>

      {/* Corner accents */}
      <div className="absolute top-24 left-6 w-16 h-16 border border-meganuel-red/20 rounded-tl-2xl pointer-events-none" />
      <div className="absolute top-24 right-6 w-16 h-16 border border-meganuel-red/20 rounded-tr-2xl pointer-events-none" />
    </section>
  );
}
