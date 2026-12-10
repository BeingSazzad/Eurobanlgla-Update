import type { LucideIcon } from "lucide-react";

export interface Step {
  icon: LucideIcon;
  title: string;
  text: string;
}

/**
 * Numbered steps side by side, joined by a dashed line: a blue icon circle with
 * its number, then a title and one or two lines. On phones the icon sits left of the text.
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
              className="absolute left-[calc(50%+48px)] right-[calc(-50%+48px)] top-7 hidden border-t-2 border-dashed border-[#c8dcf2] lg:block"
            />
          )}
          <span className="relative row-span-2 flex h-14 md:mx-auto w-14 items-center justify-center rounded-full bg-[#0066cc] text-white">
            <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.8} />
            <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#091c3a] text-[13px] font-bold ring-2 ring-white">
              {i + 1}
            </span>
          </span>
          <h3 className="mt-1 text-[18px] md:mt-5 font-bold text-[#091c3a]">{title}</h3>
          <p className="mt-1.5 max-w-[36ch] md:mx-auto md:mt-2 text-[15px] leading-relaxed text-[#52647a]">{text}</p>
        </li>
      ))}
    </ol>
  );
}
