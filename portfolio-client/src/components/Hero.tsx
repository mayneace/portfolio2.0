import { useState, useEffect } from "react";
import { profile } from "../data/profile";
import HeroBackground from "./HeroBackground";
import Letsworktogether from "./reusables/Letsworktogether";
// import portrait from '../assets/hero-portrait.jpeg'

const heropotrait =
  "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1797783328/copy_of_img_9372.jpg";

export default function Hero() {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Triggers when scrolled past 20px (adjust threshold as needed)
      if (window.scrollY > 20) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col justify-center overflow-x-clip px-5 py-6 sm:px-[clamp(1rem,11.46vw,200px)] sm:py-16 bg-[#F1F5F8]/5"
    >
      <HeroBackground
        className="opacity-15"
        gridClassName="stroke-1"
        dotsClassName="[r:2px] opacity-90"
        lineClassName="stroke-1 opacity-90"
      />
      <div className="relative z-10 flex w-full flex-col gap-y-6 sm:gap-y-8 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-x-12 xl:gap-x-16">
        {/* On phones the children flow in DOM order (headline, portrait, intro, button).
            From lg the wrapper becomes a flex column so the text groups tightly
            beside the portrait instead of stretching to its height. */}
        <div className="contents lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:items-start lg:gap-6">
          <h1 className="order-1 text-pretty text-center font-sans text-[clamp(2.85rem,6.5vw,3.5rem)] leading-11 font-black tracking-tighter text-foreground lg:text-left lg:text-5xl xl:text-6xl">
            Building Seamless{" "}
            <span className="text-primary">Digital Experiences.</span>
          </h1>

          <p className="order-3 mx-auto max-w-xl text-pretty text-center text-base leading-relaxed tracking-tight text-gray-500 sm:text-lg lg:mx-0 lg:text-left">
            Hi, I'm {profile.firstname}, {profile.tagline}
          </p>

          <Letsworktogether className="order-4" />

          {/* // default outline secondary ghost destructive link
// default xs sm lg icon    */}

          <div className="order-4 flex justify-between mt-4 font-heading text-balance tracking-tight text-ring uppercase">
            <p className="text-sm">{profile.title}</p>

            <p className="text-sm">{profile.Stacks}</p>

            {/* Scroll Indicator Arrow */}
            <div
              className={`bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 transition-all duration-300 hidden lg:block ${
                hasScrolled
                  ? "opacity-0 pointer-events-none translate-y-4"
                  : "opacity-100"
              }`}
            >
              <div className="flex-col w-5 h-8 rounded-full border flex justify-center items-center p-1 border-gray-200">
                <p className="motion-safe:animate-bounce text-accent text-md mt-1.25">
                  ↓
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Portrait enclosed in an arch */}
        <div className="relative z-50 order-2 mx-auto w-full max-w-60 sm:max-w-xs md:max-w-sm lg:col-start-2 lg:row-start-1 lg:max-w-sm xl:max-w-md">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-t-full rounded-b-[3rem] bg-accent/20 blur-3xl"
          />
          <div className="relative overflow-hidden rounded-t-full rounded-b-[2rem] bg-linear-to-b from-accent/5 via-white/5 to-transparent p-2">
            <div className="overflow-hidden rounded-t-full rounded-b-[1.5rem]">
              <img
                src={heropotrait}
                alt={`Portrait of ${profile.name}`}
                className="aspect-3/4 w-full object-cover object-top rounded-b-2xl"
              />
            </div>
          </div>
        </div>
      </div>
      <hr className="order-5 lg:hidden mt-3"/>
    </section>
  );
}
