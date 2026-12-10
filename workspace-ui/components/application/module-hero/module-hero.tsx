import { useId, type ReactNode } from "react";
import { cx } from "../../../utils/cx";

export interface ModuleHeroProps {
  title: string;
  headingAs?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  /** Decorative image URLs. Without a dark image, both themes use the light image. */
  art?: { light: string; dark?: string };
  eyebrow?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

const artClass = "absolute inset-0 size-full object-cover";

export function ModuleHero({
  title,
  headingAs: Heading = "h1",
  art,
  eyebrow,
  description,
  icon,
  meta,
  actions,
  className,
}: ModuleHeroProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className={cx("@container relative isolate overflow-hidden rounded-2xl bg-background-secondary-default", className)}
    >
      {art && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 @lg:start-auto @lg:h-full @lg:w-3/5"
        >
          <img src={art.light} alt="" className={cx(artClass, art.dark && "dark:hidden")} />
          {art.dark && <img src={art.dark} alt="" className={cx(artClass, "hidden dark:block")} />}
          <div className="absolute inset-0 bg-linear-to-t from-background-secondary-default to-transparent @lg:bg-linear-to-r @lg:via-background-secondary-default/85 @lg:rtl:bg-linear-to-l" />
        </div>
      )}
      <div className={cx(
        "relative flex min-h-56 min-w-0 flex-col justify-center gap-3 p-5 @lg:p-8",
        art && "pt-28 @lg:max-w-[70%] @lg:pt-8",
      )}>
        {eyebrow != null && (
          <div className="wrap-anywhere text-caption-1-medium text-accent-700 dark:text-accent-300">{eyebrow}</div>
        )}
        <div className="flex min-w-0 items-center gap-3">
          {icon != null && <span aria-hidden="true" className="flex shrink-0 text-text-primary">{icon}</span>}
          <Heading id={titleId} className="min-w-0 wrap-anywhere text-title-1-semibold tracking-tight text-text-primary @lg:text-display-4-semibold">
            {title}
          </Heading>
        </div>
        {description != null && (
          <div className="max-w-prose wrap-anywhere text-body-regular leading-relaxed text-text-secondary">{description}</div>
        )}
        {(actions != null || meta != null) && (
          <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 pt-1">
            {actions != null && <div className="flex min-w-0 flex-wrap items-center gap-2">{actions}</div>}
            {meta != null && <div className="min-w-0 wrap-anywhere text-caption-1-regular text-text-secondary">{meta}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
