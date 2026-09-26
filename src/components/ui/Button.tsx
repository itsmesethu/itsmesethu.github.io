"use client";

import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "@/components/ui/Magnetic";
import { useCursor } from "@/components/layout/CursorContext";
import styles from "./Button.module.scss";

type CommonProps = {
  variant?: "primary" | "outline" | "ghost";
  children: ReactNode;
  arrow?: boolean;
  className?: string;
  cursorLabel?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsAnchor = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

export function Button({
  variant = "outline",
  children,
  arrow = false,
  className,
  cursorLabel,
  ...rest
}: ButtonProps) {
  const { setCursor, resetCursor } = useCursor();
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");

  const pointerHandlers = {
    onMouseEnter: () => setCursor("hover", cursorLabel),
    onMouseLeave: resetCursor,
  };

  const content = (
    <span className={styles.content}>
      <span>{children}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          ↗
        </span>
      )}
    </span>
  );

  if ("href" in rest && rest.href) {
    const { href, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <Magnetic>
        <a href={href} className={classes} {...pointerHandlers} {...anchorRest}>
          {content}
        </a>
      </Magnetic>
    );
  }

  const buttonRest = rest as ButtonAsButton;
  return (
    <Magnetic>
      <button type="button" className={classes} {...pointerHandlers} {...buttonRest}>
        {content}
      </button>
    </Magnetic>
  );
}
