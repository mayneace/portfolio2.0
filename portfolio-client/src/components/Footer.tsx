import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 flex h-14 md:h-16 items-center justify-between px-4 sm:px-[clamp(1rem,11.46vw,200px)] text-center text-sm text-neutral-500">
      <div>
        {" "}
        &copy; {new Date().getFullYear()} {profile.name}
      </div>
      <button>back to top</button>
    </footer>
  );
}
