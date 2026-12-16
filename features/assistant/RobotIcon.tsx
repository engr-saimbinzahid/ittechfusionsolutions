export function RobotIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 7v7" stroke="#a9ddff" strokeWidth="3" />
      <circle cx="24" cy="6" r="3" fill="#75f4dc" />
      <rect x="2" y="21" width="44" height="12" rx="5" fill="#80bbff" />
      <path fill="#f7fcff" d="M6 24C6 14 12 11 24 11s18 3 18 13v5c0 8-5 12-14 12h-9l-7 4v-6c-4-2-6-5-6-10z" />
      <rect x="10" y="17" width="28" height="19" rx="9" fill="#102848" />
      <path d="M18 24v4m12-4v4" stroke="#72f3dd" strokeWidth="3.8" strokeLinecap="round" />
    </svg>
  );
}
