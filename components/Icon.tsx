// Line icons from our mockups (heart, house, spray bottle, paw, chef hat, book…).
const paths: Record<string, string> = {
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  house: "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6",
  spray: "M6 3h8l3 1.5-3 1.5H6zM8 6v3h4V6M12.5 6.5l2.5 4M6 9h8l1.5 3v8a1 1 0 0 1-1 1H5.5a1 1 0 0 1-1-1v-8zM7.5 15h5",
  paw: "M8 13c-2 2-3 4-1 6 1 1 3 0 5 0s4 1 5 0c2-2 1-4-1-6-2-2-6-2-8 0zM6 9a1.5 2 0 1 0 0.1 0M10 6a1.5 2 0 1 0 0.1 0M14 6a1.5 2 0 1 0 0.1 0M18 9a1.5 2 0 1 0 0.1 0",
  chef: "M7 15v-2.2a3.6 3.6 0 0 1 .9-7.1 4.4 4.4 0 0 1 8.2 0 3.6 3.6 0 0 1 .9 7.1V15zM7 15h10v3.5a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1zM10 15v-3M14 15v-3",
  book: "M2 6c3-1.5 6-1.5 10 1v13c-4-2.5-7-2.5-10-1zM22 6c-3-1.5-6-1.5-10 1v13c4-2.5 7-2.5 10-1z",
  search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
  mail: "M3 6h18v12H3zM3.5 6.5l8.5 6.5 8.5-6.5",
  check: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 12.3l2.8 2.8 5.5-5.8",
  shield: "M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6zM9 12l2 2 4-4",
  arrow: "M5 12h14M13 6l6 6-6 6",
  card: "M3 6h18v12H3zM3 10h18M7 15h4",
  grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
  people: "M9 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18.5 14.8c1.6.8 2.6 2.6 3 5.2",
  calendar: "M4 5h16v15H4zM4 10h16M8 3v4M16 3v4",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2",
  pin: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z",
};

// Thinner lines for the detailed icons so they stay clear when small.
const strokes: Record<string, number> = { paw: 1.4, spray: 1.6, chef: 1.6 };

export default function Icon({
  name,
  size = 22,
  color = "currentColor",
}: {
  name: string;
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokes[name] ?? 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] ?? paths.heart} />
    </svg>
  );
}
