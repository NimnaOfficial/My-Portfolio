import React from "react";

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

  const baseClass = `liquid-btn ${
    variant === "primary" ? "liquid-btn-primary" : "liquid-btn-ghost"
  } ${className}`;

  if ("href" in props && props.href) {
    const anchorProps = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={props.href} className={baseClass} {...anchorProps}>
        <span className="liquid-btn-invert-layer" aria-hidden="true" />
        {children}
      </a>
    );
  }

  const buttonProps = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={buttonProps.type || "button"} className={baseClass} {...buttonProps}>
      <span className="liquid-btn-invert-layer" aria-hidden="true" />
      {children}
    </button>
  );
};
