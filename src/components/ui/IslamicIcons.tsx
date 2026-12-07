import type { SVGProps } from "react";

// Lucide has no Kaaba, so this one follows its 24px stroke style.
function Icon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export function KaabaIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <Icon {...props}>
      <path d="M12 3 21 7v10l-9 4-9-4V7zM3 7l9 4 9-4M12 11v10" />
      {/* the kiswah's gold band */}
      <path d="m3 10.5 9 4 9-4" stroke="#d4a017" strokeWidth={2.2} />
      <path d="M15 19.7v-3l2.5-1.1v3" />
    </Icon>
  );
}
