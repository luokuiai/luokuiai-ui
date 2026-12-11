"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";

export interface DesktopNavigationRailProps extends ComponentPropsWithoutRef<"nav"> {
  "aria-label": string;
  brand?: ReactNode;
  footer?: ReactNode;
}

/** A fixed-width rail. The host supplies its destinations and navigation state. */
export const DesktopNavigationRail = forwardRef<HTMLElement, DesktopNavigationRailProps>(function DesktopNavigationRail({
  brand, footer, children, className, ...props
}, ref) {
  return (
    <nav {...props} ref={ref} className={cx(
      "flex min-h-0 w-[60px] shrink-0 flex-col items-center gap-2 border-e border-separator-border bg-background-secondary-default py-2",
      className,
    )}>
      {brand != null && <div className="grid size-9 shrink-0 place-items-center">{brand}</div>}
      <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-1 overflow-y-auto p-1 [scrollbar-width:none]">
        {children}
      </div>
      {footer != null && <div className="flex shrink-0 flex-col items-center gap-1">{footer}</div>}
    </nav>
  );
});

export interface DesktopNavigationItemProps extends ComponentPropsWithoutRef<"button"> {
  "aria-label": string;
  children: ReactNode;
}

/** Use aria-current="page" for the destination selected by the host. */
export const DesktopNavigationItem = forwardRef<HTMLButtonElement, DesktopNavigationItemProps>(function DesktopNavigationItem({
  children, className, type = "button", ...props
}, ref) {
  return (
    <button {...props} ref={ref} type={type} className={cx(
      "grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg text-foreground-icon-secondary [&_svg]:size-5",
      "hover:bg-background-secondary-hover hover:text-text-primary aria-[current=page]:bg-accent-500/12 aria-[current=page]:text-text-primary",
      "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}>
      {children}
    </button>
  );
});

export * from "./desktop-navigation-icons";
