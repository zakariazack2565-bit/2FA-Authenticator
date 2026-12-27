interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLogo({ size = "md", className = "" }: BrandLogoProps) {
  const dims =
    size === "lg" ? "h-14 w-14" : size === "sm" ? "h-8 w-8" : "h-9 w-9";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center rounded-xl border border-crimson-500/45 bg-gradient-to-br from-crimson-500/20 via-navy-850 to-navy-950 shadow-[0_0_24px_-6px_rgba(244,63,94,0.5)] ${dims} ${className}`}
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-[72%] w-[72%]"
      >
        <path
          d="M18 4L29 8.8V17.4C29 24.4 24.3 29.8 18 32C11.7 29.8 7 24.4 7 17.4V8.8L18 4Z"
          fill="#F43F5E"
          fillOpacity="0.14"
          stroke="#FB5C74"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 18.4L16.7 21.6L23 14.8"
          stroke="#34D399"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
