"use client";

import type { MouseEventHandler, ReactNode } from "react";
import { cx } from "../../../utils/cx";

export type DirectoryCardPrimaryAction =
  | { href: string; target?: string; rel?: string; onClick?: MouseEventHandler<HTMLAnchorElement> }
  | { href?: never; onClick: MouseEventHandler<HTMLButtonElement>; disabled?: boolean };

export interface DirectoryCardProps {
  /** The visible title is also the name of the primary action. */
  title: string;
  primaryAction: DirectoryCardPrimaryAction;
  icon?: ReactNode;
  metadata?: ReactNode;
  description?: ReactNode;
  /** Independent controls beside the title, such as an enable switch. */
  trailingAction?: ReactNode;
  /** Supplemental content and independent controls below the description. */
  footer?: ReactNode;
  className?: string;
}

const actionClass = cx(
  "min-h-6 min-w-6 max-w-full cursor-pointer text-start wrap-anywhere outline-none",
  "hover:text-accent-700 focus-visible:text-accent-700 dark:hover:text-accent-300 dark:focus-visible:text-accent-300",
  "after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-border-focus-ring",
  "disabled:cursor-default disabled:opacity-60 disabled:after:hidden",
);

export function DirectoryCard({
  title,
  primaryAction,
  icon,
  metadata,
  description,
  trailingAction,
  footer,
  className,
}: DirectoryCardProps) {
  return (
    <article className={cx(
      "relative isolate flex min-w-0 flex-col gap-3 rounded-2xl bg-background-secondary-default p-4",
      "transition-colors has-[h3_:enabled:hover]:bg-background-secondary-hover has-[h3_a:hover]:bg-background-secondary-hover",
      className,
    )}>
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-[1_1_12rem] items-start gap-3">
          {icon != null && (
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background-primary-default text-accent-700 dark:text-accent-300">
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <h3 className="text-body-medium text-text-primary">
              {typeof primaryAction.href === "string" ? (
                <a {...primaryAction} className={cx("inline-flex items-center", actionClass)}>{title}</a>
              ) : (
                <button type="button" onClick={primaryAction.onClick} disabled={primaryAction.disabled} className={actionClass}>
                  {title}
                </button>
              )}
            </h3>
            {metadata != null && (
              <div className="wrap-anywhere text-caption-1-regular text-text-secondary">{metadata}</div>
            )}
          </div>
        </div>
        {/* Keep secondary controls above the primary action's stretched hit area. */}
        {trailingAction != null && <div className="relative z-10 flex flex-wrap items-center gap-2">{trailingAction}</div>}
      </div>
      {description != null && <div className="wrap-anywhere text-body-2-regular text-text-secondary">{description}</div>}
      {footer != null && <div className="relative z-10 mt-auto min-w-0 wrap-anywhere">{footer}</div>}
    </article>
  );
}
