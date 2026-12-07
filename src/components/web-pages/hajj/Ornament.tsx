/** Gold divider: two rules meeting an eight-pointed star. */
export default function Ornament({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex items-center justify-center gap-3 ${className}`}>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#c9a24b]" />
      <svg viewBox="0 0 24 24" className="h-5 w-5 motion-safe:animate-[spin_24s_linear_infinite]" fill="none" stroke="#c9a24b" strokeWidth="1.5">
        <path d="M5 5h14v14H5z" />
        <path d="M12 2.100 21.900 12 12 21.900 2.100 12z" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#c9a24b]" />
    </span>
  );
}
