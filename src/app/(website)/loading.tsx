import Skeleton from "@/components/ui/Skeleton";

/** Page-shaped placeholder shown while a route loads: heading, intro line, then a row of cards. */
export default function Loading() {
  return (
    <div role="status" aria-busy="true" className="mx-auto max-w-[1304px] px-4 pb-28 pt-12 sm:px-6 lg:px-8 lg:pt-20">
      <Skeleton className="h-10 w-2/3 max-w-[420px] sm:h-12" />
      <Skeleton className="mt-4 h-5 w-full max-w-[560px]" />
      <Skeleton className="mt-2 h-5 w-4/5 max-w-[440px]" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <Skeleton className="aspect-[4/3] w-full rounded-3xl" />
            <Skeleton className="mt-4 h-6 w-3/4" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-2 h-4 w-2/3" />
          </div>
        ))}
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
