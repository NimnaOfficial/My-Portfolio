import React from "react";

interface LavaBarProps {
  percent: number;
  heightClass?: string;
  showTip?: boolean;
  className?: string;
}

export const LavaBar: React.FC<LavaBarProps> = ({
  percent,
  heightClass = "h-1.5",
  showTip = false,
  className = "",
}) => {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div
      className={`relative w-full rounded-full bg-white/10 [data-theme=light]:bg-black/10 ${heightClass} ${className}`}
      style={{ backgroundColor: "var(--hairline)" }}
    >
      <div
        className="lava-bar-shell h-full transition-[width] duration-700 ease-out"
        style={{ width: `${clamped}%` }}
      >
        <div className="lava-bar-flow" />
      </div>
      {showTip && clamped > 2 && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#22d3ee,0_0_18px_#ec4899]"
          style={{ left: `calc(${clamped}% - 4px)` }}
        />
      )}
    </div>
  );
};
