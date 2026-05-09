"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CircularTestimonials } from "@/components/CircularTestimonials";
import { MessageSquareQuote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Meganuel Consortium delivered our luxury residential estate project with exceptional quality and professionalism. Their attention to detail and commitment to timelines made the entire process seamless. I highly recommend their services.",
    name: "Chief Emmanuel Adeyemi",
    designation: "CEO, Adeyemi Properties Ltd",
    src: "/images/testimonials/person-1.jpg",
  },
  {
    quote:
      "Working with Meganuel on our commercial complex was an outstanding experience. Their team's expertise in modern construction techniques and project management ensured we received a world-class facility that exceeds all expectations.",
    name: "Dr. Amara Okafor",
    designation: "Director, Nova Commercial Ventures",
    src: "/images/testimonials/person-2.jpg",
  },
  {
    quote:
      "The renovation of our family home was handled with remarkable care and precision. Meganuel understood our vision and transformed it into reality. The craftsmanship is outstanding and the project was completed ahead of schedule.",
    name: "Engineer Babatunde Okonkwo",
    designation: "Retired Director, Federal Housing Authority",
    src: "/images/testimonials/person-3.jpg",
  },
];

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".testimonials-header",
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
        ".testimonials-carousel",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".testimonials-carousel",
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
      id="testimonials"
      className="relative w-full py-20 sm:py-32 overflow-hidden bg-[#f7f7fa] dark:bg-[#0a0a0a]"
    >
      {/* Subtle pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(192,57,43,0.08) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="testimonials-header text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-[3px] uppercase bg-meganuel-red/10 text-meganuel-red border border-meganuel-red/20 mb-6">
            <MessageSquareQuote size={14} />
            Testimonials
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-foreground uppercase tracking-tight mb-6">
            Client Stories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Hear from our valued clients about their experience working with Meganuel Consortium
            on their construction and renovation projects.
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="testimonials-carousel flex justify-center">
          <CircularTestimonials
            testimonials={testimonials}
            autoplay={true}
            colors={{
              name: "var(--foreground)",
              designation: "hsl(var(--muted-foreground))",
              testimony: "var(--foreground)",
              arrowBackground: "var(--meganuel-charcoal)",
              arrowForeground: "#f1f1f7",
              arrowHoverBackground: "var(--meganuel-red)",
            }}
            fontSizes={{
              name: "28px",
              designation: "16px",
              quote: "18px",
            }}
          />
        </div>
      </div>
    </section>
  );
}
