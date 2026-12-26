/** Original Collabnix hub mark: an abstract module outline with a signal trace. Not an NVIDIA mark. */
export function Logo({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="none">
      <rect x="3" y="3" width="26" height="26" rx="7" className="fill-accent" />
      <rect x="9" y="9" width="14" height="14" rx="2.5" stroke="white" strokeWidth="2" className="dark:stroke-[#0d100f]" />
      <path d="M12 16h2.5l1.5-3 2 6 1.5-3H21" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="dark:stroke-[#0d100f]" />
    </svg>
  );
}
