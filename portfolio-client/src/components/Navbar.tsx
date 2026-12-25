import { Button, buttonVariants } from "@/components/ui/button";
// import { profile } from "@/data/profile";
import { useEffect, useRef, useState, type TouchEvent } from "react";
import { GitBranch, Mail, Phone } from "lucide-react";

const logo =
  "https://res.cloudinary.com/dqe0pt9kn/image/upload/v1797616433/3dlogo.png";

interface SocialLink {
  icon: React.ReactNode;
  name: string;
  href: string;
}

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

const socials: SocialLink[] = [
  {
    name: "Mail",
    icon: <Mail className="size-6 text-destructive" aria-hidden="true" />,
    href: "mailto:mosesadebayour@gmail.com",
  },
  {
    name: "Github",
    icon: <GitBranch className="size-6 text-primary" aria-hidden="true" />,
    href: "https://github.com/mayneace",
  },
  {
    name: "Whatsapp",
    icon: <Phone className="size-6 text-emerald-500" aria-hidden="true" />,
    href: "https://wa.me/2348172621849",
  },
];

const whatsapp = socials.find((social) =>
  social.href.startsWith("https://wa.me/"),
);

const MENU_ID = "mobile-menu";
const glassSurface = "bg-[#F1F5F8]/5 backdrop-blur-lg";

// The two stripes of the hamburger. They slide together, then rotate into an X.
const stripe =
  "absolute top-[9px] left-0 h-0.5 w-5 rounded-full bg-current transition-[translate,rotate] duration-500 motion-reduce:transition-none";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  // While the menu is open, the page behind it can't scroll
  // useEffect(() => {
  //   if (!open) return;

  //   const html = document.documentElement;
  //   const previousOverflow = html.style.overflow;
  //   html.style.overflow = "hidden";

  //   // Runs whenever the menu closes (or this component goes away): undo the lock
  //   return () => {
  //     html.style.overflow = previousOverflow;
  //   };
  // }, [open]);

  // Close if the window grows to the desktop layout
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Swipe right on the panel to close it
  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0];
    if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
  };
  const handleTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!start || !touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (dx > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Clicking anywhere on the bar (logo and empty space included) closes the mobile menu */}
      <nav
        aria-label="Main"
        onClick={() => setOpen(false)}
        className={`flex h-14.5 md:h-18 items-center justify-between px-8 sm:px-[clamp(1rem,11.46vw,200px)] ${glassSurface} border-b border-gray-100`}
      >
        {/* logo */}
        <a href="#home" className="">
          {/* {profile.shortName} */}
          <img
            src={logo}
            alt="Logo"
            className="w-10 h-10 object-contain bg-transparent"
          />
        </a>

        {/* Desktop links */}
        <ul className="lg:flex hidden items-center text-sm font-medium text-foreground lg:gap-8">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* WhatsApp shortcut (desktop only: on phones it is in the drawer's socials list) */}
        <div className="hidden lg:inline-flex">
          {whatsapp && (
            <a
              href={whatsapp.href}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                variant: "default",
                size: "lg",
                className: "",
              })}
            >
              Let's Talk
            </a>
          )}
        </div>

        {/* default outline secondary ghost destructive link */}
        {/* default xs sm lg icon */}

        {/* Mobile menu button: two stripes that turn into an X */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={(event) => {
            event.stopPropagation(); // otherwise the bar's click would immediately close it again
            setOpen((current) => !current);
          }}
        >
          <span className="relative block size-5" aria-hidden="true">
            <span
              className={`${stripe} ${open ? "rotate-315" : "-translate-y-0.75"}`}
            />
            <span
              className={`${stripe} ${open ? "-rotate-315" : "translate-y-0.75"}`}
            />
          </span>
        </Button>
      </nav>

      {/*
        Mobile drawer. It starts at top-[57px], which is the navbar height (56px + 1px border),
        so the navbar and its button stay visible. Change it if you change the navbar height.
      */}
      {/* <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={`fixed inset-x-0 top-14.25 bottom-0 md:hidden ${
          open ? "opacity-0" : "pointer-events-none opacity-0"
        }`}
      /> */}
      <div
        id={MENU_ID}
        inert={!open}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`fixed z-20 flex flex-col justify-between px-4 py-6 sm:px-[clamp(1rem,11.46vw,200px)] top-14.25 md:top-18 right-0 bottom-0 w-full overflow-y-auto overscroll-contain ${glassSurface} transition-[translate,visibility] duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <div aria-label="Mobile" className="flex flex-col gap-3">
          <p className="text-end pr-5 pt-2 text-xs text-ring">Menu</p>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={buttonVariants({
                variant: "ghost",
                size: "lg",
                className: "justify-end text-base",
              })}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* socials */}
        <div className="flex flex-col gap-6">
          <p className="text-end pr-5 pt-2 text-xs text-ring">Socials</p>
          {socials.map((social) => {
            const isMail = social.href.startsWith("mailto:");

            return (
              <a
                key={social.name}
                href={social.href}
                target={isMail ? undefined : "_blank"}
                rel={isMail ? undefined : "noreferrer"}
                className={buttonVariants({
                  variant: "ghost",
                  size: "lg",
                  className: "justify-end gap-3 text-base",
                })}
              >
                {social.name}
                {social.icon}
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
