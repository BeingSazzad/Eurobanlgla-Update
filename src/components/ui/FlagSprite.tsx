import { ASSETS } from "@/data/site";

interface FlagSpriteProps {
  flagIndex: number;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "w-[18px] h-[12px]",
  md: "w-[22px] h-[15px]",
  lg: "w-[28px] h-[19px]",
};

export default function FlagSprite({ flagIndex, size = "md" }: FlagSpriteProps) {
  const safeIndex = Math.max(0, Math.min(20, flagIndex));

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-sm shadow-[0_0_0_1px_rgba(255,255,255,0.22)] ${SIZE_CLASSES[size]}`}
      aria-hidden="true"
    >
      <img
        src={ASSETS.flagSprite}
        alt=""
        draggable={false}
        className="absolute top-0 h-full w-[2100%] max-w-none pointer-events-none select-none"
        style={{ left: `${-safeIndex * 100}%` }}
      />
    </span>
  );
}
