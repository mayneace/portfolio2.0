import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import SocialLinks from "./reusables/SocialLinks";

const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");

    if (!hero || !("IntersectionObserver" in window)) {
      const updateVisibility = () =>
        setShowBackToTop(window.scrollY > window.innerHeight * 0.75);
      updateVisibility();
      window.addEventListener("scroll", updateVisibility, { passive: true });
      return () => window.removeEventListener("scroll", updateVisibility);
    }

    const observer = new IntersectionObserver(
      ([entry]) => setShowBackToTop(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#07111f] text-white">
      <img
        src={profile.portrait}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -right-10 bottom-0 z-0 hidden h-[28rem] w-[26rem] object-contain object-bottom opacity-[0.09] grayscale sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-[#07111f] via-[#07111f]/95 to-transparent"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-12 sm:px-8 sm:py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr] lg:gap-16 lg:px-12">
        <div className="max-w-sm">
          <a
            href="#home"
            className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <img
              src={profile.logo}
              alt=""
              loading="lazy"
              decoding="async"
              className="size-12 object-contain"
            />
            <span className="font-heading text-xl font-bold tracking-tight">
              {profile.techname}
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
            Building thoughtful digital experiences with reliable, modern web
            technology.
          </p>
          <SocialLinks
            className="mt-5 flex-row items-center gap-2"
            linkClassName="size-10 p-0"
            textClassName="sr-only"
            iconClassName="size-5"
          />
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
            Explore
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3">
            {footerLinks.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="text-sm text-slate-300 transition-colors hover:text-white focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-200">
            Let&apos;s connect
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
            Have an idea or a project in mind? I&apos;d love to hear about it.
          </p>
          <a
            href={profile.mail}
            className="mt-3 inline-block text-sm font-medium text-sky-300 underline decoration-sky-300/40 underline-offset-4 transition-colors hover:text-white"
          >
            Send me an email
          </a>
        </div>
      </div>

      <div className="relative z-10 border-t border-white/10 px-5 py-5 text-center text-xs text-slate-400 sm:px-8 lg:px-12">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>

      <Button
        type="button"
        variant="default"
        size="icon-lg"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-5 bottom-5 z-40 rounded-full shadow-lg shadow-black/20 transition-all duration-300 sm:right-8 sm:bottom-8 ${
          showBackToTop
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUp aria-hidden="true" />
      </Button>
    </footer>
  );
}
