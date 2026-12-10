import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { ChevronDownSmall } from "../../foundations/icons/chevrons";
import { cx } from "../../../utils/cx";

export type NativeSelectProps = Omit<ComponentPropsWithoutRef<"select">, "size" | "multiple"> & {
  size?: "sm" | "md";
};

/** BoardUI styling for a single-select control with the browser's native picker. */
export const NativeSelect = forwardRef<HTMLSelectElement, NativeSelectProps>(function NativeSelect({
  size = "md", className, ...props
}, ref) {
  return (
    <span className="relative inline-grid min-w-0 max-w-full items-center">
      <select {...props} ref={ref} className={cx(
        "w-full min-w-0 cursor-pointer appearance-none rounded-2lg border border-border-button-default bg-background-primary-default text-text-primary shadow-xs",
        "hover:border-border-button-hover hover:bg-background-primary-hover",
        "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
        "disabled:cursor-not-allowed disabled:bg-background-primary-disabled disabled:text-text-tertiary disabled:shadow-none",
        size === "sm" ? "h-8 ps-2 pe-7 text-body-2-medium" : "h-9 ps-2.5 pe-8 text-body-medium",
        className,
      )} />
      <ChevronDownSmall aria-hidden className="pointer-events-none absolute end-2 size-4 text-text-secondary" />
    </span>
  );
});
