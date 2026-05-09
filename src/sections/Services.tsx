"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home, Building2, Paintbrush, Truck, ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Home,
    title: "Residential Construction",
    description:
      "From luxury villas to modern apartment complexes, we build homes that combine aesthetic beauty with structural integrity. Our residential projects are designed for comfort, sustainability, and lasting value.",
    image: "/images/services/residential.jpg",
    features: ["Custom Home Building", "Estate Development", "Luxury Villas", "Apartment Complexes"],
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    description:
      "We deliver state-of-the-art commercial spaces including office towers, retail centers, and hospitality venues. Our commercial constructions meet international standards for safety and functionality.",
    image: "/images/services/commercial.jpg",
    features: ["Office Towers", "Shopping Malls", "Hotels & Resorts", "Mixed-Use Developments"],
  },
  {
    icon: Paintbrush,
    title: "Renovation & Remodeling",
    description:
      "Transform existing spaces with our expert renovation services. We breathe new life into outdated structures while preserving their character and enhancing their functionality.",
    image: "/images/services/renovation.jpg",
    features: ["Interior Remodeling", "Facade Upgrades", "Space Optimization", "Modernization"],
  },
  {
    icon: Truck,
    title: "Infrastructure Development",
    description:
      "Our infrastructure division handles roads, bridges, and public works projects. We contribute to Nigeria&apos;s development through durable, well-engineered infrastructure solutions.",
    image: "/images/services/infrastructure.jpg",
    features: ["Road Construction", "Bridge Engineering", "Water Systems", "Public Works"],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-header",
        { y: 50, opacity: 0 },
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
        ".service-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full py-20 sm:py-32 overflow-hidden bg-background"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="services-header text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-[3px] uppercase bg-meganuel-red/10 text-meganuel-red border border-meganuel-red/20 mb-6">
            <Building2 size={14} />
            What We Do
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-foreground uppercase tracking-tight mb-6">
            Our Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Comprehensive construction and renovation solutions tailored to meet
            the unique needs of every project, big or small.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative overflow-hidden rounded-2xl border border-border bg-card hover:border-meganuel-red/30 transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <div className="w-12 h-12 rounded-xl bg-meganuel-red flex items-center justify-center shadow-lg">
                    <service.icon size={24} className="text-white" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="relative p-6 sm:p-8 -mt-12">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-foreground mb-3 group-hover:text-meganuel-red transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, fi) => (
                    <li
                      key={fi}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-meganuel-red flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-meganuel-red hover:gap-3 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
