"use client";

import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { NeonCheckbox } from "@/components/NeonCheckbox";
import {
  Phone,
  Mail,
  Globe,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  HardHat,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-header",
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
        ".contact-content",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".contact-content",
            start: "top 80%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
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
        {/* Header */}
        <div className="contact-header text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium tracking-[3px] uppercase bg-meganuel-red/10 text-meganuel-red border border-meganuel-red/20 mb-6">
            <MessageCircle size={14} />
            Get In Touch
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl md:text-6xl text-foreground uppercase tracking-tight mb-6">
            Start Your Project
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Ready to bring your vision to life? Contact us today for a free consultation
            and let&apos;s discuss how we can help with your construction or renovation project.
          </p>
        </div>

        {/* Content */}
        <div className="contact-content grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Contact Info */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div>
              <h3 className="font-display font-bold text-2xl text-foreground mb-6">
                Contact Details
              </h3>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-meganuel-red/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-meganuel-red" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Phone</div>
                    <a
                      href="tel:+2348142226539"
                      className="text-muted-foreground hover:text-meganuel-red transition-colors"
                    >
                      +234 814 222 6539
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-meganuel-red/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-meganuel-red" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Email</div>
                    <a
                      href="mailto:info@meganuel.com"
                      className="text-muted-foreground hover:text-meganuel-red transition-colors"
                    >
                      info@meganuel.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-meganuel-red/10 flex items-center justify-center flex-shrink-0">
                    <Globe size={18} className="text-meganuel-red" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Website</div>
                    <a
                      href="http://meganuel.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-meganuel-red transition-colors"
                    >
                      meganuel.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-meganuel-red/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-meganuel-red" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Address</div>
                    <span className="text-muted-foreground">
                      Redemption Close, Lekki Scheme 2,
                      <br />
                      Lagos, Nigeria
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-meganuel-red/10 flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-meganuel-red" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Business Hours</div>
                    <span className="text-muted-foreground">
                      Mon - Fri: 8:00 AM - 6:00 PM
                      <br />
                      Saturday: 9:00 AM - 2:00 PM
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Project Types */}
            <div className="p-6 rounded-2xl border border-border bg-card/50">
              <div className="flex items-center gap-2 mb-4">
                <HardHat size={18} className="text-meganuel-red" />
                <h4 className="font-display font-bold text-lg">Project Types We Handle</h4>
              </div>
              <ul className="space-y-2">
                {[
                  "Residential Construction",
                  "Commercial Buildings",
                  "Renovation & Remodeling",
                  "Infrastructure Projects",
                  "Interior Design",
                  "Project Management",
                ].map((type, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-meganuel-red flex-shrink-0" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 sm:p-10"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="firstname" className="text-foreground">
                    First Name
                  </Label>
                  <Input
                    type="text"
                    id="firstname"
                    placeholder="John"
                    required
                    className="bg-background border-border focus:border-meganuel-red focus:ring-meganuel-red/20"
                  />
                </div>
                <div className="grid w-full items-center gap-1.5">
                  <Label htmlFor="lastname" className="text-foreground">
                    Last Name
                  </Label>
                  <Input
                    type="text"
                    id="lastname"
                    placeholder="Doe"
                    required
                    className="bg-background border-border focus:border-meganuel-red focus:ring-meganuel-red/20"
                  />
                </div>
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="email" className="text-foreground">
                  Email
                </Label>
                <Input
                  type="email"
                  id="email"
                  placeholder="john@example.com"
                  required
                  className="bg-background border-border focus:border-meganuel-red focus:ring-meganuel-red/20"
                />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="phone" className="text-foreground">
                  Phone Number
                </Label>
                <Input
                  type="tel"
                  id="phone"
                  placeholder="+234 800 000 0000"
                  className="bg-background border-border focus:border-meganuel-red focus:ring-meganuel-red/20"
                />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="subject" className="text-foreground">
                  Subject
                </Label>
                <Input
                  type="text"
                  id="subject"
                  placeholder="Project Inquiry"
                  required
                  className="bg-background border-border focus:border-meganuel-red focus:ring-meganuel-red/20"
                />
              </div>

              <div className="grid w-full gap-1.5">
                <Label htmlFor="message" className="text-foreground">
                  Message
                </Label>
                <Textarea
                  placeholder="Tell us about your project requirements..."
                  id="message"
                  required
                  rows={5}
                  className="bg-background border-border focus:border-meganuel-red focus:ring-meganuel-red/20 resize-none"
                />
              </div>

              {/* Neon Checkbox */}
              <div className="flex items-center">
                <NeonCheckbox
                  label="I agree to receive follow-up communications about my project"
                  defaultChecked={false}
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-meganuel-red hover:bg-meganuel-red-bright text-white font-semibold py-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-meganuel-red/30"
              >
                <Send size={18} className="mr-2" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
