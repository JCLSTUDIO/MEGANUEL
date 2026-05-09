"use client";

import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

gsap.registerPlugin(ScrollTrigger);

export interface Gallery4Item {
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
  category: string;
  year: string;
  location: string;
}

const projects: Gallery4Item[] = [
  {
    id: "lekki-estate",
    title: "Lekki Luxury Estate",
    description:
      "A premium residential development featuring 50 luxury villas with modern amenities, landscaped gardens, and 24/7 security in the heart of Lekki.",
    href: "#contact",
    image: "/images/projects/project-1.jpg",
    category: "Residential",
    year: "2023",
    location: "Lekki, Lagos",
  },
  {
    id: "lagos-mall",
    title: "Metro Shopping Complex",
    description:
      "A state-of-the-art commercial shopping mall spanning 25,000 sqm with modern retail spaces, food courts, and entertainment facilities.",
    href: "#contact",
    image: "/images/projects/project-2.jpg",
    category: "Commercial",
    year: "2022",
    location: "Victoria Island, Lagos",
  },
  {
    id: "waterfront-villa",
    title: "Waterfront Villa Renovation",
    description:
      "Complete renovation of a waterfront property including structural upgrades, modern interior design, and infinity pool installation.",
    href: "#contact",
    image: "/images/projects/project-3.jpg",
    category: "Renovation",
    year: "2023",
    location: "Banana Island, Lagos",
  },
  {
    id: "business-tower",
    title: "Atlantic Business Tower",
    description:
      "A 15-story commercial office building featuring glass curtain walls, smart building systems, and LEED-certified sustainable design.",
    href: "#contact",
    image: "/images/projects/project-4.jpg",
    category: "Commercial",
    year: "2021",
    location: "Ikoyi, Lagos",
  },
  {
    id: "expressway-bridge",
    title: "Lekki-Epe Expressway Bridge",
    description:
      "Infrastructure development project involving construction of a modern highway interchange and bridge to improve connectivity.",
    href: "#contact",
    image: "/images/projects/project-5.jpg",
    category: "Infrastructure",
    year: "2022",
    location: "Lekki-Epe, Lagos",
  },
  {
    id: "royal-resort",
    title: "Royal Palm Resort",
    description:
      "A 5-star luxury resort featuring 120 rooms, conference facilities, spa, and multiple restaurants with contemporary African architecture.",
    href: "#contact",
    image: "/images/projects/project-6.jpg",
    category: "Hospitality",
    year: "2023",
    location: "Epe, Lagos",
  },
];

export function Projects() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!carouselApi) return;
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
      setCurrentSlide(carouselApi.selectedScrollSnap());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
    };
  }, [carouselApi]);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".projects-header",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative w-full py-20 sm:py-32 overflow-hidden bg-background">
      <div className="relative z-10">
        {/* Header */}
        <div className="projects-header container mx-auto px-4 sm:px-6 lg:px-8 mb-8 md:mb-14 lg:mb-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <div className="flex flex-col gap-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-[3px] uppercase bg-meganuel-red/10 text-meganuel-red border border-meganuel-red/20 w-fit">
                <FolderOpen size={14} />
                Portfolio
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-foreground uppercase tracking-tight">
                Our Projects
              </h2>
              <p className="max-w-lg text-muted-foreground text-base sm:text-lg">
                Explore our portfolio of landmark construction and renovation projects across Nigeria.
                Each project reflects our commitment to quality and excellence.
              </p>
            </div>
            <div className="hidden shrink-0 gap-2 md:flex">
              <button
                onClick={() => carouselApi?.scrollPrev()}
                disabled={!canScrollPrev}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-meganuel-red hover:text-white hover:border-meganuel-red disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                aria-label="Previous project"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => carouselApi?.scrollNext()}
                disabled={!canScrollNext}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-meganuel-red hover:text-white hover:border-meganuel-red disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
                aria-label="Next project"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="w-full">
          <Carousel
            setApi={setCarouselApi}
            opts={{
              align: "start",
              loop: true,
              breakpoints: {
                "(max-width: 768px)": {
                  dragFree: true,
                },
              },
            }}
          >
            <CarouselContent className="ml-0 2xl:ml-[max(8rem,calc(50vw-700px))] 2xl:mr-[max(0rem,calc(50vw-700px))]">
              {projects.map((item) => (
                <CarouselItem
                  key={item.id}
                  className="max-w-[320px] pl-[20px] lg:max-w-[400px]"
                >
                  <div className="group rounded-xl cursor-pointer">
                    <div className="relative h-full min-h-[28rem] max-w-full overflow-hidden rounded-xl">
                      {/* Image */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="absolute h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Gradient Overlay */}
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(to top, hsl(0 0% 5% / 0.9) 0%, hsl(0 0% 5% / 0.5) 40%, hsl(0 0% 5% / 0.2) 70%, transparent 100%)",
                        }}
                      />
                      {/* Category & Year Badge */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-meganuel-red text-white">
                          {item.category}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white backdrop-blur-sm">
                          {item.year}
                        </span>
                      </div>
                      {/* Content */}
                      <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-6 text-white">
                        <div className="text-xs text-white/60 mb-2 flex items-center gap-1">
                          <span>{item.location}</span>
                        </div>
                        <div className="mb-2 pt-2 text-xl font-display font-bold">
                          {item.title}
                        </div>
                        <div className="mb-6 line-clamp-2 text-sm text-white/70">
                          {item.description}
                        </div>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="flex items-center text-sm font-semibold group/link"
                        >
                          View Project
                          <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Dots */}
          <div className="mt-8 flex justify-center gap-2">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`h-2 w-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "bg-meganuel-red w-6"
                    : "bg-meganuel-red/20 hover:bg-meganuel-red/40"
                }`}
                onClick={() => carouselApi?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
