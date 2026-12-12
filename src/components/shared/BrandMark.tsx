import styles from "./BrandMark.module.css";

/**
 * Coin-stack logo mark: three stacks of 2, 3 and 5 coins rising left to right. Same geometry as
 * the app's `Icon name="brand"`. Coins are listed in stacking order (each column bottom-up, left
 * to right) so `animate` can drop them in by index.
 */
const COINS: ReadonlyArray<readonly [number, number]> = [2.5, 12, 21.5].flatMap((x, col) =>
  Array.from({ length: [2, 3, 5][col] }, (_, i) => [x, 24.2 - i * 5] as const),
);

export default function BrandMark({
  size = 22,
  animate = false,
}: {
  size?: number;
  /** Stack the coins once on mount (the navbar); still under reduced motion. */
  animate?: boolean;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={animate ? styles.animate : undefined}
    >
      {COINS.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={8} height={3.6} rx={1.8} />
      ))}
    </svg>
  );
}
