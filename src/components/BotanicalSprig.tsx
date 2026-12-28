export function BotanicalSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate 5-leaf angled stationery sprig matching reference */}
      <path
        d="M8 31 C20 27, 34 20, 50 11"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M19 26.5 C16.5 21, 18.5 15.5, 24.5 13.5 C25 19, 23 24, 19 26.5 Z"
        fill="currentColor"
      />
      <path
        d="M28.5 21.8 C27 16, 29.5 10.5, 35.5 8.5 C36 14, 33.5 19, 28.5 21.8 Z"
        fill="currentColor"
      />
      <path
        d="M24 24.2 C29.5 26, 35 24.8, 38.5 20.5 C33.5 19.2, 27.8 20.4, 24 24.2 Z"
        fill="currentColor"
      />
      <path
        d="M35.5 18.5 C41.5 20, 46.8 18.2, 50 13.8 C45 12.6, 39.2 14.5, 35.5 18.5 Z"
        fill="currentColor"
      />
      <path
        d="M46 12.8 C47.8 7.5, 52.5 5, 57.5 6 C55.8 10.8, 51 13.2, 46 12.8 Z"
        fill="currentColor"
      />
    </svg>
  );
}
