/**
 * Mapping from BiSheng CSS custom properties to `@luokui/ui/tokens.css` source
 * tokens and output format.
 *
 * Formats:
 *   - 'rgb-triple': `R G B` (consumed via `rgb(var(--x) / <alpha-value>)`)
 *   - 'hsl-triple': `H S% L%` (consumed via `hsl(var(--x))` or `hsl(var(--x) / a)`)
 *   - 'hex':        exact `#rrggbb` (or `rgba(...)` verbatim when source has alpha < 1)
 *
 * Each entry may set `dark` to point at a different source token under `.dark`
 * (for example, BiSheng inverts its `--brand-50..900` ramp in dark mode so
 * `--brand-50` is the darkest tint surface).
 */

export const BISHENG_TOKEN_MAP = [
  // --- Brand ramp (accent-derived; mirrored in [data-lk-theme] presets) ---
  { name: '--brand-50', source: '--color-accent-50', dark: '--color-accent-950', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-100', source: '--color-accent-100', dark: '--color-accent-900', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-200', source: '--color-accent-200', dark: '--color-accent-800', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-300', source: '--color-accent-300', dark: '--color-accent-700', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-400', source: '--color-accent-400', dark: '--color-accent-600', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-500', source: '--color-accent-500', dark: '--color-accent-500', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-600', source: '--color-accent-600', dark: '--color-accent-400', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-700', source: '--color-accent-700', dark: '--color-accent-300', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-800', source: '--color-accent-800', dark: '--color-accent-200', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-900', source: '--color-accent-900', dark: '--color-accent-100', format: 'rgb-triple', accentDerived: true },
  { name: '--brand-main', source: '--color-accent-500', dark: '--color-accent-500', format: 'rgb-triple', accentDerived: true },

  // --- BiSheng neutral surfaces, text, borders (rgb-triple) ---
  { name: '--bg-page', source: '--color-background-full', format: 'rgb-triple' },
  { name: '--surface-card', source: '--color-background-primary-default', format: 'rgb-triple' },
  { name: '--text-1', source: '--color-text-primary', format: 'rgb-triple' },
  { name: '--text-2', source: '--color-text-secondary', format: 'rgb-triple' },
  { name: '--text-3', source: '--color-text-tertiary', format: 'rgb-triple' },
  { name: '--text-4', source: '--color-text-disabled', format: 'rgb-triple' },
  { name: '--fill-1', source: '--color-background-secondary-default', format: 'rgb-triple' },
  { name: '--fill-2', source: '--color-background-tertiary-default', format: 'rgb-triple' },
  { name: '--fill-3', source: '--color-background-tertiary-hover', format: 'rgb-triple' },
  { name: '--fill-4', source: '--color-background-quaternary-default', format: 'rgb-triple' },
  { name: '--border-base', source: '--color-separator-border', format: 'rgb-triple' },
  { name: '--border-deep', source: '--color-border-button-hover', format: 'rgb-triple' },

  // --- Functional status colors (rgb-triple, opaque in both modes) ---
  { name: '--success', source: '--color-notification-success-foreground', format: 'rgb-triple' },
  { name: '--success-strong', source: '--color-status-lime-text', format: 'rgb-triple' },
  { name: '--warning', source: '--color-status-orange-text', format: 'rgb-triple' },
  { name: '--warning-strong', source: '--color-status-yellow-text', format: 'rgb-triple' },
  { name: '--danger', source: '--color-text-error-primary', format: 'rgb-triple' },
  { name: '--danger-strong', source: '--color-text-destructive', format: 'rgb-triple' },

  // --- shadcn / Radix HSL triples consumed by platform tailwind.config.js ---
  { name: '--background', source: '--color-background-full', format: 'hsl-triple' },
  { name: '--foreground', source: '--color-text-primary', format: 'hsl-triple' },
  { name: '--muted', source: '--color-background-secondary-default', format: 'hsl-triple' },
  { name: '--muted-foreground', source: '--color-text-secondary', format: 'hsl-triple' },
  { name: '--border', source: '--color-separator-border', format: 'hsl-triple' },
  // platform tailwind uses `hsl(var(--input)/0.15)` so map to primary ink for visible hairline borders
  { name: '--input', source: '--color-text-primary', format: 'hsl-triple' },
  { name: '--ring', source: '--color-border-focus-ring', format: 'hsl-triple', accentDerived: true },
  { name: '--primary', source: '--color-accent-500', format: 'hsl-triple', accentDerived: true },
  { name: '--primary-foreground', source: '--color-text-white', format: 'hsl-triple' },
  { name: '--secondary', source: '--color-background-secondary-default', format: 'hsl-triple' },
  { name: '--secondary-foreground', source: '--color-text-primary', format: 'hsl-triple' },
  { name: '--accent', source: '--color-background-secondary-hover', format: 'hsl-triple' },
  { name: '--accent-foreground', source: '--color-text-primary', format: 'hsl-triple' },
  { name: '--popover', source: '--color-background-primary-default', format: 'hsl-triple' },
  { name: '--popover-foreground', source: '--color-text-primary', format: 'hsl-triple' },
  { name: '--card', source: '--color-background-primary-default', format: 'hsl-triple' },
  { name: '--card-foreground', source: '--color-text-primary', format: 'hsl-triple' },
  { name: '--destructive', source: '--color-text-error-primary', format: 'hsl-triple' },
  { name: '--destructive-foreground', source: '--color-text-white', format: 'hsl-triple' },

  // --- Platform legacy semantic colors (hex / rgba) ---
  { name: '--error-background', source: '--color-notification-error-background', format: 'hex' },
  { name: '--error-foreground', source: '--color-notification-error-foreground', format: 'hex' },
  { name: '--success-background', source: '--color-notification-success-background', format: 'hex' },
  { name: '--success-foreground', source: '--color-notification-success-foreground', format: 'hex' },
  { name: '--info-background', source: '--color-notification-information-background', format: 'hex' },
  { name: '--info-foreground', source: '--color-notification-information-foreground', format: 'hex' },
  { name: '--status-red', source: '--color-text-error-primary', format: 'hex' },
  { name: '--status-yellow', source: '--color-status-yellow-text', format: 'hex' },
  { name: '--status-green', source: '--color-notification-success-foreground', format: 'hex' },
  { name: '--status-blue', source: '--color-accent-500', format: 'hex', accentDerived: true },

  // --- Charts (hex, consumed via getComputedStyle by ECharts) ---
  { name: '--chart-track', source: '--color-chart-track', format: 'hex' },
  { name: '--chart-cursor', source: '--color-chart-cursor', format: 'hex' },
  { name: '--chart-neutral', source: '--color-chart-neutral', format: 'hex' },
  { name: '--chart-1', source: '--color-chart-1', format: 'hex' },
  { name: '--chart-1-active', source: '--color-chart-1-active', format: 'hex' },
  { name: '--chart-2', source: '--color-chart-2', format: 'hex' },
  { name: '--chart-2-active', source: '--color-chart-2-active', format: 'hex' },
  { name: '--chart-3', source: '--color-chart-3', format: 'hex' },
  { name: '--chart-3-active', source: '--color-chart-3-active', format: 'hex' },
  { name: '--chart-4', source: '--color-chart-4', format: 'hex' },
  { name: '--chart-4-active', source: '--color-chart-4-active', format: 'hex' },
  { name: '--chart-5', source: '--color-chart-5', format: 'hex' },
  { name: '--chart-5-active', source: '--color-chart-5-active', format: 'hex' },
  { name: '--chart-6', source: '--color-chart-6', format: 'hex' },
  { name: '--chart-6-active', source: '--color-chart-6-active', format: 'hex' },
  { name: '--chart-7', source: '--color-chart-7', format: 'hex' },
  { name: '--chart-7-active', source: '--color-chart-7-active', format: 'hex' },
  { name: '--chart-8', source: '--color-chart-8', format: 'hex' },
  { name: '--chart-8-active', source: '--color-chart-8-active', format: 'hex' },
  { name: '--chart-9', source: '--color-chart-9', format: 'hex' },
  { name: '--chart-9-active', source: '--color-chart-9-active', format: 'hex' },
]

export const PRESET_THEMES = ['classic-blue', 'emerald', 'violet']
