/**
 * Noctorium's mark at 24, 28 or 32 pixels, from a picture made for that size (twice over, for sharp screens):
 * noctorium.png shrunk by the browser fades the drawing's thin lines into the black.
 */
export function Mark({ size, className }: { size: 24 | 28 | 32; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element -- already the right size; nothing to optimise
  return <img src={`/mark-${size}.png`} alt="" width={size} height={size} className={className} />;
}