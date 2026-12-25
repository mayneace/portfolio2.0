import { profile } from "@/data/profile";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import HeroBackground from "./HeroBackground";
import Letsworktogether from "./reusables/Letsworktogether";

export default function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () => setHasScrolled(window.scrollY > 24);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-hidden bg-[#F1F5F8]/5 px-5 py-6 sm:px-[clamp(1rem,11.46vw,200px)] sm:py-16 lg:min-h-svh lg:px-12 lg:py-24"
    >
      <HeroBackground className="pointer-events-none absolute inset-0 z-0 opacity-15" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-y-6 sm:gap-y-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)_minmax(0,1fr)] lg:grid-rows-[auto_minmax(0,1fr)_auto] lg:items-center lg:gap-x-10 lg:gap-y-8">
        <h1 className="order-1 text-pretty text-center font-sans text-[clamp(2.85rem,6.5vw,3.5rem)] leading-11 font-black tracking-tighter text-foreground lg:col-span-3 lg:row-start-1 lg:max-w-5xl lg:justify-self-center lg:text-[clamp(4rem,7.2vw,6.6rem)]">
          Building Seamless{" "}
          <span className="text-primary">Digital Experiences.</span>
        </h1>

        <div className="contents lg:col-start-1 lg:row-start-2 lg:flex lg:flex-col lg:items-start lg:justify-center lg:gap-6">
          <p className="order-3 mx-auto max-w-xl text-pretty text-center text-base leading-relaxed tracking-tight text-gray-500 sm:text-lg lg:order-none lg:mx-0 lg:text-left">
            <span className="lg:hidden">
              Hi, I&apos;m {profile.firstname}, {profile.tagline}
            </span>
            <span className="hidden lg:inline">
              Hi, I&apos;m {profile.name}, a {profile.title}. I turn complex
              requirements into clear, reliable web experiences that feel great
              to use.
            </span>
          </p>
          <Letsworktogether className="order-4 lg:order-none lg:justify-start" />
        </div>

        <div className="relative z-10 order-2 mx-auto w-full max-w-60 sm:max-w-xs md:max-w-sm lg:col-start-2 lg:row-start-2 lg:max-w-sm xl:max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-t-full rounded-b-[3rem] bg-primary/15 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] bg-gradient-to-b from-primary/10 via-white/5 to-transparent p-2">
            <div className="overflow-hidden rounded-t-full rounded-b-[1.5rem]">
              <img
                src={profile.portrait}
                alt={`Portrait of ${profile.name}`}
                className="aspect-[3/4] w-full rounded-b-2xl object-cover object-top"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>

        <div className="hidden lg:col-start-3 lg:row-start-2 lg:flex lg:flex-col lg:items-start lg:justify-center lg:gap-5">
          <p className="max-w-sm text-lg leading-relaxed text-muted-foreground">
            Thoughtful design meets dependable engineering. Let&apos;s create
            something useful, memorable, and built to last.
          </p>
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full font-semibold text-primary transition-colors hover:text-primary/75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Explore my work
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="order-4 mt-4 flex w-full items-center justify-between gap-3 font-heading text-balance tracking-tight text-ring uppercase lg:col-span-3 lg:row-start-3 lg:mt-0 lg:grid lg:grid-cols-[1fr_auto_1fr_auto] lg:border-t lg:border-border/60 lg:pt-6">
          <p className="text-sm">
            <span className="lg:hidden">{profile.title}</span>
            <span className="hidden lg:inline">Focus · {profile.Stacks}</span>
          </p>
          <span className="hidden h-10 w-px bg-border lg:block" />
          <p className="text-sm">
            <span className="lg:hidden">{profile.Stacks}</span>
            <span className="hidden lg:inline">Based in Nigeria · Worldwide</span>
          </p>
          <a
            href="#about"
            aria-label="Scroll to about section"
            className={`hidden items-center gap-2 justify-self-end text-sm font-medium text-muted-foreground transition-all duration-500 hover:text-foreground lg:flex ${
              hasScrolled ? "translate-y-1 opacity-0" : "opacity-100"
            }`}
          >
            Scroll to explore
            <ArrowDown aria-hidden="true" className="size-4 animate-bounce" />
          </a>
        </div>
        <hr className="order-5 mt-3 lg:hidden" />
      </div>
    </section>
  );
}
