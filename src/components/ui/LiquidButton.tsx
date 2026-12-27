import React, { useRef, useState, useCallback } from "react";
import { usePerformance } from "../../context/PerformanceContext";

type BaseProps = {
  variant?: "primary" | "ghost";
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type LiquidButtonProps = ButtonProps | AnchorProps;

export const LiquidButton: React.FC<LiquidButtonProps> = (props) => {
  const { variant = "primary", className = "", children, ...rest } = props;
  const { tier, isFinePointer, reducedMotion } = usePerformance();
  const ref = useRef<HTMLElement | null>(null);
  const cachedRect = useRef<DOMRect | null>(null);
  const [inverted, setInverted] = useState(false);

  const enableMagnetic = isFinePointer && !reducedMotion && tier !== "eco";

  const onPointerEnter = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enableMagnetic || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      cachedRect.current = rect;
      const rx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
      const ry = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100;
      ref.current.style.setProperty("--btn-mx", `${rx.toFixed(1)}%`);
      ref.current.style.setProperty("--btn-my", `${ry.toFixed(1)}%`);
      setInverted(true);
    },
    [enableMagnetic]
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (!enableMagnetic || !ref.current) return;
      const rect = cachedRect.current || ref.current.getBoundingClientRect();
      const rx = Math.max(0, Math.min(100, ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100));
      const ry = Math.max(0, Math.min(100, ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100));
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
      const sx = 1 + Math.min(0.05, Math.abs(dx) * 0.004);
      const sy = 1 - Math.min(0.03, Math.abs(dx) * 0.002) + Math.min(0.04, Math.abs(dy) * 0.003);

      ref.current.style.setProperty("--btn-mx", `${rx.toFixed(1)}%`);
      ref.current.style.setProperty("--btn-my", `${ry.toFixed(1)}%`);
      ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    },
    [enableMagnetic]
  );

  const onPointerLeave = useCallback(() => {
    cachedRect.current = null;
    setInverted(false);
    if (ref.current) {
      ref.current.style.transform = "";
    }
  }, []);

  const baseClass = `liquid-btn ${variant === "primary" ? "liquid-btn-primary" : "liquid-btn-ghost"} ${
    inverted ? "is-inverted" : ""
  } ${className}`;

  if ("href" in props && props.href) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a
        ref={(el) => {
          ref.current = el;
        }}
        href={props.href}
        className={baseClass}
        onPointerEnter={onPointerEnter}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        {...anchorProps}
      >
        <span className="liquid-btn-invert-layer" aria-hidden="true" />
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button
      ref={(el) => {
        ref.current = el;
      }}
      type={buttonProps.type || "button"}
      className={baseClass}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...buttonProps}
    >
      <span className="liquid-btn-invert-layer" aria-hidden="true" />
      {children}
    </button>
  );
};
