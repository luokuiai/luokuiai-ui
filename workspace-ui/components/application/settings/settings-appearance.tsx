"use client";

import { useId, type ReactNode } from "react";
import { RiArrowDownSLine, RiCheckLine } from "@remixicon/react";
import { Button } from "../../base/buttons/button";
import { SegmentedControl, SegmentedControlItem } from "../../base/segmented-control/segmented-control";
import { cx } from "../../../utils/cx";
import { CustomColorPicker, type CustomColorPickerProps } from "../theme/custom-color-picker";
import { SettingsCard, SettingsSectionLabel } from "./settings-rows";

export interface SettingsAppearanceProps<Theme extends string = string, Accent extends string = string> {
  themeOptions: readonly { value: Theme; label: string }[];
  themeValue: Theme;
  onThemeChange: (theme: Theme) => void;
  themeLabel?: string;
  accentPresets: readonly { value: Accent; label: string; color: string }[];
  /** Selected preset, or null while a custom color is active. */
  accentValue: Accent | null;
  onAccentChange: (accent: Accent) => void;
  accentLabel?: string;
  onResetAccent?: () => void;
  resetLabel?: string;
  customColor?: Pick<CustomColorPickerProps, "value" | "onChange"> & { label?: string };
  /** Host-provided save feedback, announced as a status when provided. */
  feedback?: ReactNode;
  className?: string;
}

export function SettingsAppearance<Theme extends string, Accent extends string>({
  themeOptions,
  themeValue,
  onThemeChange,
  themeLabel = "色彩模式",
  accentPresets,
  accentValue,
  onAccentChange,
  accentLabel = "强调色",
  onResetAccent,
  resetLabel = "恢复默认",
  customColor,
  feedback,
  className,
}: SettingsAppearanceProps<Theme, Accent>) {
  const accentLabelId = useId();

  return (
    <div className={cx("flex w-full min-w-0 flex-col gap-5", className)}>
      <SettingsCard className="flex-row flex-wrap items-center justify-between gap-2 px-3 py-2.5">
        <span className="text-body-regular text-text-primary">{themeLabel}</span>
        <SegmentedControl
          aria-label={themeLabel}
          selectedKeys={[themeValue]}
          onSelectionChange={(keys) => {
            const option = themeOptions.find(({ value }) => keys.has(value));
            if (option && option.value !== themeValue) onThemeChange(option.value);
          }}
          className="max-w-full flex-wrap"
        >
          {themeOptions.map(({ value, label }) => (
            <SegmentedControlItem key={value} id={value} className="min-w-0 wrap-anywhere whitespace-normal">
              {label}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </SettingsCard>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2 pe-1">
          <SettingsSectionLabel className="w-auto"><span id={accentLabelId}>{accentLabel}</span></SettingsSectionLabel>
          {onResetAccent && <Button variant="secondary" size="small" onClick={onResetAccent}>{resetLabel}</Button>}
        </div>
        <SettingsCard className="gap-3 px-3 py-3">
          <div role="group" aria-labelledby={accentLabelId} className="flex flex-wrap gap-2">
            {accentPresets.map(({ value, label, color }) => {
              const selected = value === accentValue;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => { if (!selected) onAccentChange(value); }}
                  className={cx(
                    "flex min-h-8 min-w-0 cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-start text-body-2-medium",
                    "outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
                    selected
                      ? "bg-accent-500/14 text-text-primary ring-1 ring-accent-500/60 dark:bg-accent-400/18"
                      : "bg-background-primary-default text-text-secondary hover:bg-background-primary-hover hover:text-text-primary",
                  )}
                >
                  <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-separator-border" style={{ backgroundColor: color }} />
                  <span className="min-w-0 wrap-anywhere">{label}</span>
                  {selected && <RiCheckLine aria-hidden="true" className="size-4 shrink-0" />}
                </button>
              );
            })}
          </div>
          {customColor && (
            <details className="group/custom-color border-t border-separator-border pt-2">
              <summary className="flex min-h-8 cursor-pointer list-none items-center gap-2 rounded-md px-1 text-body-2-medium text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring [&::-webkit-details-marker]:hidden">
                <span aria-hidden="true" className="size-4 shrink-0 rounded-full border border-separator-border" style={{ backgroundColor: customColor.value }} />
                <span className="min-w-0 wrap-anywhere">{customColor.label ?? "自定义强调色"}</span>
                <RiArrowDownSLine aria-hidden="true" className="ms-auto size-4 shrink-0 group-open/custom-color:rotate-180" />
              </summary>
              <CustomColorPicker
                className="mt-2 w-full max-w-64"
                value={customColor.value}
                onChange={(hex) => { if (hex.toLowerCase() !== customColor.value.toLowerCase()) customColor.onChange(hex); }}
              />
            </details>
          )}
        </SettingsCard>
      </div>
      {feedback != null && <div role="status" className="wrap-anywhere text-body-2-regular text-text-secondary">{feedback}</div>}
    </div>
  );
}
