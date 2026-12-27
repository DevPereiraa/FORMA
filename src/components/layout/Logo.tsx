/** Symbol built from the three primitives of the system: square, quarter circle and circle. */
export function LogoMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true" className="x-mark">
      <path d="M0 0h6.5v6.5H0zM7.5 0H14a6.5 6.5 0 0 1-6.5 6.5zM0 7.5h6.5V14H0z" fill="currentColor" />
      <circle cx="10.75" cy="10.75" r="3.25" fill="var(--signal)" />
    </svg>
  );
}
export function Logo({ size }: { size?: number }) {
  return <span className="x-logo"><LogoMark size={size} /><b>FORMA</b></span>;
}
