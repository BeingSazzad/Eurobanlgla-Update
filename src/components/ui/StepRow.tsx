import type { LucideIcon } from "lucide-react";

export interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

/**
 * Numbered steps side by side, joined by a dashed line: a blue icon circle, then "Step N",
 * a title and one or two lines. On phones the icon sits left of the text.
 * The number sits with the text, not on the circle, so the circles and the line between them stay clean.
 */
export default function StepRow({ steps }: { steps: Step[] }) {
  const cols = steps.length === 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3";
  return (
    <ol className={`grid gap-8 ${cols}`}>
      {steps.map(({ icon: Icon, title, text }, i) => (
        <li key={title} className="relative grid grid-cols-[3.5rem_1fr] gap-x-4 text-left md:block md:text-center">
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute left-[calc(50%+48px)] right-[calc(-50%+48px)] top-7 hidden border-t-2 border-dashed border-line-control lg:block"
            />
          )}
          <span className="relative row-span-3 flex h-14 md:mx-auto w-14 items-center justify-center rounded-full bg-brand text-white">
            <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
          </span>
          {/* Screen readers already hear the list number, so this is for the eye only */}
          <p aria-hidden="true" className="mt-0.5 text-[14px] font-semibold text-brand md:mt-5">
            Step {i + 1}
          </p>
          <h3 className="type-h4 mt-0.5 text-ink md:mt-1">{title}</h3>
          <p className="mt-1.5 max-w-[36ch] md:mx-auto md:mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
        </li>
      ))}
    </ol>
  );
}
