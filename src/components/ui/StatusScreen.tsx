/** A blue globe with a plane circling it: stands in for the 0 of an error code. */
function GlobeZero() {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className="h-[0.9em] w-[0.9em] shrink-0">
      <ellipse cx="100" cy="100" rx="98" ry="44" transform="rotate(-24 100 100)" fill="none" stroke="#9cc3ef" strokeWidth="2.5" strokeDasharray="6 8" />
      <circle cx="100" cy="100" r="76" fill="#0066cc" />
      <g fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2.5">
        <ellipse cx="100" cy="100" rx="34" ry="76" />
        <path d="M24 100h152M34 62h132M34 138h132M100 24v152" />
      </g>
      <path d="M118 66c0-9 7-16 16-16s16 7 16 16c0 12-16 28-16 28s-16-16-16-28Z" fill="#fff" />
      <circle cx="134" cy="66" r="6" fill="#0066cc" />
      {/* The plane travels round the globe; it stays still when motion is reduced */}
      <g className="origin-center motion-safe:animate-[spin_14s_linear_infinite]">
        <g transform="translate(14 62) rotate(-30) scale(1.6)">
          <path
            d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
            fill="#091c3a"
          />
        </g>
      </g>
    </svg>
  );
}

/** Light full-width screen for "not found" and "something broke" states. */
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
    <section className="bg-[#f4f8fc] text-[#091c3a]">
      <div className="mx-auto flex min-h-[70vh] max-w-[1304px] flex-col items-center justify-center px-4 pb-footer pt-20 text-center sm:px-6 lg:px-8">
        {code && (
          // The middle 0 becomes the globe, so the code reads as 4-globe-4
          <p aria-hidden="true" className="flex items-center gap-[0.04em] font-display text-[clamp(6rem,20vw,12rem)] font-extrabold leading-none text-[#091c3a]">
            {code[0]}
            {code[1] === "0" ? <GlobeZero /> : code[1]}
            {code.slice(2)}
          </p>
        )}
        <h1 className="type-h1 mt-6 font-display font-bold">{title}</h1>
        <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-[#52647a]">{message}</p>
        <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          {children}
        </div>
      </div>
    </section>
  );
}

export const STATUS_PRIMARY =
  "btn btn-primary w-full sm:w-auto";
export const STATUS_SECONDARY =
  "btn btn-outline w-full sm:w-auto";
