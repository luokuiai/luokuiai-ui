"use client";

import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cx } from "../../utils/cx";
import { RailModuleIcon, type DesktopNavigationIconId } from "./desktop-navigation-icons";

export { RailModuleIcon, type DesktopNavigationIconId } from "./desktop-navigation-icons";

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
      <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-1 overflow-y-auto p-1 [scrollbar-width:none]" data-desktop-navigation-list>
        {children}
      </div>
      {footer != null && <div className="flex shrink-0 flex-col items-center gap-1">{footer}</div>}
    </nav>
  );
});

export interface DesktopNavigationItemProps extends ComponentPropsWithoutRef<"button"> {
  "aria-label": string;
  icon?: DesktopNavigationIconId;
  label?: string;
  groupStart?: boolean;
  unread?: boolean;
}

/** Use aria-current="page" for the destination selected by the host. */
export const DesktopNavigationItem = forwardRef<HTMLButtonElement, DesktopNavigationItemProps>(function DesktopNavigationItem({
  children, icon, label, groupStart, unread, className, type = "button", ...props
}, ref) {
  const selected = props["aria-current"] === "page";
  return (
    <button {...props} ref={ref} type={type} data-desktop-navigation-group-start={groupStart || undefined} className={cx(
      "group relative grid size-[42px] shrink-0 cursor-pointer place-items-center rounded-xl text-foreground-icon-secondary",
      "hover:bg-background-secondary-hover hover:text-text-primary data-[desktop-navigation-group-start=true]:mt-[13px]",
      "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-not-allowed disabled:opacity-50",
      selected && "bg-accent-500/14 text-accent-700 ring-1 ring-inset ring-accent-500/20 dark:bg-accent-400/18 dark:text-accent-300 dark:ring-accent-400/25",
      className,
    )}>
      {icon ? <span className="flex flex-col items-center justify-center" data-desktop-navigation-content>
        <span className={cx("grid place-items-center", icon !== "bots" && "h-[25px]")} data-desktop-navigation-icon={icon}>
          <RailModuleIcon moduleId={icon} active={selected} />
        </span>
        {label && <span className={cx(
          "whitespace-nowrap font-medium",
          // The companion rotates into the lower right. Keep the short name in the opposite corner.
          icon === "bots" ? "absolute start-px bottom-0 text-[9px] leading-[8px] tracking-[-0.8px]" : "text-[11px] leading-3",
        )} data-desktop-navigation-label>{label}</span>}
      </span> : children}
      {unread && <span aria-hidden="true" className="pointer-events-none absolute end-1.5 top-1.5 size-1.5 rounded-full bg-accent-500" data-desktop-navigation-unread />}
    </button>
  );
});
