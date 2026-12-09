import RoutePattern from "@/components/ui/RoutePattern";

/** Full-width navy screen for "not found" and "something broke" states. */
export default function StatusScreen({
  code,
  title,
  message,
  children,
}: {
  code?: string;
  title: string;
  message: string;
  children: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#071a3d] text-white">
      <RoutePattern className="-z-10" />
      <div className="mx-auto flex min-h-[70vh] max-w-[1304px] flex-col items-center justify-center px-4 py-20 text-center sm:px-6 lg:px-8">
        {code && (
          <p aria-hidden="true" className="font-display text-[clamp(5rem,18vw,11rem)] font-extrabold leading-none text-[#7dd3fc]">
            {code}
          </p>
        )}
        <h1 className="type-h1 mt-4 font-display font-bold">{title}</h1>
        <p className="mt-4 max-w-[44ch] text-[16px] leading-relaxed text-[#dbeafe]">{message}</p>
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          {children}
        </div>
      </div>
    </section>
  );
}

export const STATUS_PRIMARY =
  "btn btn-light w-full sm:w-auto";
export const STATUS_SECONDARY =
  "btn btn-ghost w-full sm:w-auto";
