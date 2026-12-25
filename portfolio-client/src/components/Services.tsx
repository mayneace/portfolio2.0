import { ArrowUpRight } from "lucide-react";
import Letsworktogether from "./reusables/Letsworktogether";

const services = [
  {
    title: "Full-Stack Web Applications",
    description:
      "Custom web applications that bring thoughtful React interfaces together with dependable backend systems.",
  },
  {
    title: "Business Website Development",
    description:
      "Responsive, accessible websites that make your services clear and help customers take the next step.",
  },
  {
    title: "Search Engine Optimization (SEO)",
    description:
      "Search-friendly web applications structure, clear metadata, crawlable content, and performance-conscious implementation.",
  },
  {
    title: "API & Backend Development",
    description:
      "Reliable APIs and server-side features built to connect your product and support your workflow.",
  },
  {
    title: "Database & Integrations",
    description:
      "Well-structured data and practical integrations that help the tools your business relies on work together.",
  },
  {
    title: "Support & Optimization",
    description:
      "Maintenance, bug fixes, and performance improvements to keep your website dependable as you grow.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="flex min-h-[calc(100svh-4.5rem)] flex-col justify-center bg-[#F6F5F1]/40 px-5 py-20 text-[#18252D] sm:px-[clamp(1rem,11.46vw,200px)] sm:py-20"
    >
      <div className="w-full">
        <header className="">
          <p className="mb-7 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-primary/20">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-primary/20"
            />
            services
          </p>
          <h2
            id="services-heading"
            className="font-sans text-[clamp(2.35rem,6.5vw,3.5rem)] text-pretty text-3xl font-black tracking-tighter text-foreground lg:text-5xl xl:text-6xl"
          >
            Aligning tech with
            <br />
            Real business value.
          </h2>
          <p className="mt-5 text-pretty text-center text-base leading-relaxed text-slate-600 sm:text-lg">
            From initial concept to ongoing optimization, I build practical
            digital experiences tailored to your business needs.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
          {services.map(({ title, description }, index) => (
            <article
              key={title}
              className="border-t border-[#D8D6CF] py-6 sm:py-7"
            >
              <p className="font-heading text-sm font-semibold tabular-nums text-primary/30">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-heading text-xl font-bold tracking-tight sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* <a
          href="#contact"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#183746] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#245166] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
        >
          Have a project in mind?
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </a> */}

        <Letsworktogether icon={ArrowUpRight} variant="secondary"/>
      </div>
    </section>
  );
}
