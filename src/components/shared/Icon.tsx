/** Line icons on an 18 × 18 grid; they take the colour of the text around them. */
const PATHS = {
  home: "M3 8l6-5 6 5v7H3z",
  grid: "M3 3h5v5H3zM10 3h5v5h-5zM3 10h5v5H3zM10 10h5v5h-5z",
  box: "M3 6l6-3 6 3v6l-6 3-6-3zM3 6l6 3 6-3M9 9v6",
  people: "M6.5 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM2 15c0-3 2-4.5 4.5-4.5S11 12 11 15M12 3.5a2.5 2.5 0 010 4.5M13 10.8c1.9.4 3 1.9 3 4.2",
  doc: "M5 2h6l3 3v11H5zM7.5 8h4M7.5 11h4",
  bill: "M4 2h10v14l-2.5-1.5L9 16l-2.5-1.5L4 16zM7 6h4M7 9h4",
  cash: "M2 5h14v8H2zM9 11a2 2 0 100-4 2 2 0 000 4z",
  chart: "M3 15V9M9 15V3M15 15V6",
  cal: "M3 4h12v11H3zM3 8h12M6 2v3M12 2v3",
  search: "M8 13A5 5 0 108 3a5 5 0 000 10zM12 12l3.5 3.5",
  plus: "M9 4v10M4 9h10",
  spark: "M9 2l1.8 5.2L16 9l-5.2 1.8L9 16l-1.8-5.2L2 9l5.2-1.8z",
  menu: "M3 5h12M3 9h12M3 13h12",
  right: "M3.5 9h11M10 4.5L14.5 9 10 13.5",
  left: "M14.5 9h-11M8 4.5L3.5 9 8 13.5",
  warn: "M9 3l7 12H2zM9 8v3M9 13v.1",
  bell: "M5 12V8a4 4 0 018 0v4l1.5 1.5h-11zM7.8 15.5h2.4",
  chev: "M7 4.5L11.5 9 7 13.5",
  check: "M4 9.5l3.5 3.5L14 6",
  cam: "M2 6h3l1.5-2h5L13 6h3v9H2zM9 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
  mob: "M5 2h8v14H5zM8 13.5h2",
} as const;

export type IconName = keyof typeof PATHS;

export default function Icon({
  name,
  size = 18,
  weight = 1.5,
}: {
  name: IconName;
  size?: number;
  weight?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
