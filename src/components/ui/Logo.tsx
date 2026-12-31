/** NK monogram: the K grows out of the N's right-hand stem. */
export function Logo({ className = "h-6 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 34 31" fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M3 28V3l14 25V3" className="stroke-violet" />
      <path d="M31 3 17 17.500l14 10.500" className="stroke-sky" />
    </svg>
  );
}
