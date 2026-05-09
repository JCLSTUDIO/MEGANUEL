"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ParticleText } from "@/components/ParticleText";
import { Building2, Users, Calendar, MapPin, Award, HardHat } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: "top 85%",
      once: true,
      onEnter: () => {
        gsap.to({ val: 0 }, {
          val: target,
          duration: 2,
          ease: "power2.out",
          onUpdate: function () {
            setCount(Math.floor(this.targets()[0].val));
          },
        });
      },
    });
    return () => trigger.kill();
  }, [target]);

  return (
    <div ref={ref} className="font-display font-black text-4xl sm:text-5xl text-meganuel-red">
      {count}
      {suffix}
    </div>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-content",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );

      gsap.fromTo(
        ".about-stat-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-stats-grid",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Calendar, value: 16, suffix: "+", label: "Years Active", desc: "Since 2008" },
    { icon: Building2, value: 150, suffix: "+", label: "Projects Completed", desc: "Across Nigeria" },
    { icon: Award, value: 2008, suffix: "", label: "Year Founded", desc: "Lekki, Lagos" },
    { icon: MapPin, value: 1, suffix: "", label: "Headquarters", desc: "Lagos, Nigeria" },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-20 sm:py-32 overflow-hidden bg-background"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: `linear-gradient(rgba(192,57,43,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(192,57,43,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="about-content text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-[3px] uppercase bg-meganuel-red/10 text-meganuel-red border border-meganuel-red/20 mb-6">
            <HardHat size={14} />
            About Us
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-foreground uppercase tracking-tight mb-6">
            Building Excellence
            <span className="text-meganuel-red block">Since 2008</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-base sm:text-lg leading-relaxed">
            Meganuel Consortium is a premier construction and renovation company headquartered
            in Lekki, Lagos. For over 16 years, we have delivered exceptional residential,
            commercial, and infrastructure projects that define Nigeria&apos;s modern landscape.
          </p>
        </div>

        {/* Particle Text Effect */}
        <div className="about-content mb-16">
          <ParticleText
            words={["MEGANUEL", "EST. 2008", "150+ PROJECTS", "LAGOS, NIGERIA", "CONSORTIUM"]}
          />
        </div>

        {/* Mission & Vision */}
        <div className="about-content grid md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-meganuel-red/10 flex items-center justify-center mb-6">
              <Building2 size={24} className="text-meganuel-red" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To deliver world-class construction and renovation services that transform
              communities and exceed client expectations through innovation, integrity,
              and uncompromising quality standards.
            </p>
          </div>
          <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
            <div className="w-12 h-12 rounded-xl bg-meganuel-red/10 flex items-center justify-center mb-6">
              <Users size={24} className="text-meganuel-red" />
            </div>
            <h3 className="font-display font-bold text-2xl text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be Nigeria&apos;s most trusted construction partner, recognized for
              building iconic structures that stand the test of time and contribute
              to the nation&apos;s growth and development.
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="about-stats-grid grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="about-stat-card group relative p-6 sm:p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-meganuel-red/30 transition-all duration-500 hover:-translate-y-1"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-meganuel-red/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <stat.icon size={24} className="text-meganuel-red mb-4" />
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                <div className="font-semibold text-foreground mt-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
