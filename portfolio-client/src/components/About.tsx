import { useState } from "react";
// import workspaceIllustration from "../assets/about-workspace.svg";
import { profile } from "../data/profile";
import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
import Letsworktogether from "./reusables/Letsworktogether";
import HeroBackground from "./HeroBackground";

const aboutMe =
  "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1797979793/IMG_9434.jpg";

export default function About() {
  const [isTechStackPaused, setIsTechStackPaused] = useState(false);

  const toggleTechStackAnimation = () => {
    setIsTechStackPaused((paused) => !paused);
  };

  return (
    <section
      id="about"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-x-clip px-5 py-6 sm:px-[clamp(1rem,11.46vw,200px)] sm:py-16 bg-[#F1F5F8]/5 gap-5"
    >
      <HeroBackground
        className="opacity-5"
        gridClassName="stroke-1"
        dotsClassName="[r:2px] opacity-60"
        lineClassName="stroke-1 opacity-30"
      />

      <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.4em] text-primary/20">
        <span aria-hidden="true" className="size-2 rounded-full bg-primary/20" />
        summary
      </p>

      <h2 className="font-sans text-[clamp(2.85rem,6.5vw,3.5rem)] text-pretty text-3xl font-black tracking-tighter text-foreground lg:text-center lg:text-5xl xl:text-6xl">
        About me
      </h2>
      <div className="lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-x-12 lg:gap-y-8">
        <figure className="mt-6 w-full overflow-hidden rounded-4xl border border-primary/35 bg-sky-50 shadow-2xl shadow-primary/30 lg:mt-0">
          <img
            src={aboutMe}
            alt="Adebayo Moses at a workstation with code on the monitor"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </figure>
        <div className="mt-6 space-y-4 text-pretty text-center text-base leading-relaxed tracking-tight text-gray-500 sm:text-lg lg:mx-0 lg:mt-0 lg:text-left">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Letsworktogether
          variant="outline"
          className="py-0 lg:col-span-2 lg:justify-self-center"
        />
      </div>

      <div className="mt-4">
        <button
          type="button"
          aria-pressed={isTechStackPaused}
          onClick={toggleTechStackAnimation}
          className="mb-2 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          {isTechStackPaused ? "Resume skills animation" : "Pause skills animation"}
        </button>
        <div
          className="overflow-hidden"
          aria-label="Technology skills"
        >
          <div
            className="tech-stack-track flex w-max"
            style={{
              animationPlayState: isTechStackPaused ? "paused" : "running",
            }}
          >
            {[false, true].map((isDuplicate) => (
              <ul
                key={String(isDuplicate)}
                aria-hidden={isDuplicate || undefined}
                className="flex w-max shrink-0 items-center gap-3 pr-3"
              >
                {profile.skills.map((skill, index) => (
                  <li key={`${skill}-${index}`}>
                    <Badge
                      variant="secondary"
                      className="h-auto rounded-full border-primary/10 px-4 py-2 text-xs"
                    >
                      {skill}
                    </Badge>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
