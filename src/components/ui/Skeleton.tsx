/** Placeholder block with a shimmer sweep while content loads. Size and shape come from className. */
export default function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`skeleton rounded-xl ${className}`} />;
}
