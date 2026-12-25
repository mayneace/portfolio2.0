import { useId } from "react";
import { cn } from "@/lib/utils";

interface HeroBackgroundProps {
  className?: string;
  gridClassName?: string;
  dotsClassName?: string;
  lineClassName?: string;
}

export default function HeroBackground({
  className,
  gridClassName,
  dotsClassName,
  lineClassName,
}: HeroBackgroundProps) {
  const id = useId().replace(/:/g, "");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 82% 42%, rgb(0 172 210 / 11%), transparent 34%), radial-gradient(ellipse at 12% 8%, rgb(0 172 210 / 5%), transparent 30%)",
      }}
    >
      <svg
        className={cn("absolute inset-0 h-full w-full opacity-15", className)}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern
            id={`${id}-hero-grid`}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              className={gridClassName}
              d="M 64 0 H 0 V 64"
              stroke="#7896A2"
              strokeOpacity="0.49"
              strokeWidth="1"
            />
          </pattern>
          <pattern
            id={`${id}-hero-dots`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <circle
              className={dotsClassName}
              cx="1"
              cy="1"
              r="2"
              fill="#7896A2"
              fillOpacity="0.72"
            />
          </pattern>
          <linearGradient
            id={`${id}-hero-line`}
            x1="760"
            y1="180"
            x2="1400"
            y2="760"
          >
            <stop stopColor="#00ACD2" stopOpacity="0" />
            <stop offset="0.52" stopColor="#00ACD2" stopOpacity="0.22" />
            <stop offset="1" stopColor="#00ACD2" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill={`url(#${id}-hero-grid)`} />
        <rect width="1440" height="900" fill={`url(#${id}-hero-dots)`} />
        <g
          className={lineClassName}
          stroke={`url(#${id}-hero-line)`}
          strokeWidth="1.25"
        >
          <circle cx="1070" cy="450" r="220" />
          <circle cx="1070" cy="450" r="278" />
          <circle cx="1070" cy="450" r="336" />
          <path d="M 760 170 C 940 270, 1200 270, 1390 130" />
          <path d="M 760 730 C 960 620, 1200 650, 1420 790" />
        </g>
        <circle cx="1070" cy="450" r="3" fill="#00ACD2" fillOpacity="0.38" />
        <circle cx="760" cy="170" r="2" fill="#00ACD2" fillOpacity="0.3" />
        <circle cx="1390" cy="130" r="2" fill="#00ACD2" fillOpacity="0.3" />
      </svg>
    </div>
  );
}
