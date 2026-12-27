export function TelegramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21.4 4.2L18.2 19.3C17.96 20.36 17.33 20.62 16.44 20.12L11.55 16.52L9.19 18.79C8.93 19.05 8.71 19.27 8.21 19.27L8.56 14.3L17.61 6.12C18 5.77 17.52 5.58 17 5.93L5.81 12.97L0.99 11.46C-0.06 11.13 -0.08 10.41 1.21 9.9L20.04 2.64C20.91 2.31 21.68 2.84 21.4 4.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
