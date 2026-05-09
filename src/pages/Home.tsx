"use client";

import { useState, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { Projects } from "@/sections/Projects";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import FlowArt, { FlowSection } from "@/components/FlowArt";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const handleLoaderComplete = () => {
    setLoading(false);
    setTimeout(() => setShowContent(true), 100);
  };

  useEffect(() => {
    if (!showContent) return;
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);
    return () => clearTimeout(timer);
  }, [showContent]);

  return (
    <>
      {/* Loader */}
      {loading && <Loader onComplete={handleLoaderComplete} />}

      {/* Main Content */}
      <div
        className={`transition-opacity duration-1000 ${
          showContent ? "opacity-100" : "opacity-0"
        }`}
      >
        <Navbar />

        <FlowArt aria-label="Meganuel site scroll">
          <FlowSection aria-label="Hero">
            <Hero />
          </FlowSection>

          <FlowSection aria-label="About">
            <About />
          </FlowSection>

          <FlowSection aria-label="Services">
            <Services />
          </FlowSection>

          <FlowSection aria-label="Projects">
            <Projects />
          </FlowSection>

          <FlowSection aria-label="Testimonials">
            <Testimonials />
          </FlowSection>

          <FlowSection aria-label="Contact">
            <Contact />
          </FlowSection>

          <FlowSection aria-label="Footer">
            <Footer />
          </FlowSection>
        </FlowArt>
      </div>
    </>
  );
}
