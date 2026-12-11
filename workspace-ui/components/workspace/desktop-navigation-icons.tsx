"use client";

import { motion } from "motion/react";
import { AgentAvatar } from "../application/agent-avatar/agent-avatar";
import { FOLD_CONFIG, type AvatarConfig } from "../application/agent-avatar/model";
import { cx } from "../../utils/cx";
export type DesktopNavigationIconId = "chat" | "bots" | "tasks" | "images" | "automation" | "knowledge" | "subscriptions" | "plugins" | "apps" | "tools";

const botAvatar = { ...FOLD_CONFIG, foldShape: "flower", hue: 253, saturation: 65, eyes: "neutral", seed: 42 } satisfies AvatarConfig;
const companionAvatar = { ...FOLD_CONFIG, foldShape: "star", hue: 179, saturation: 47, eyes: "happy", seed: 37 } satisfies AvatarConfig;

/**
 * Living animated multi-agent icon for the Bot module:
 * pairs two real BoardUI `AgentAvatar` characters with subtle spring separation
 * on hover / active selection so multi-agent collaboration reads at a glance.
 */
export function AnimatedBotRailIcon({
  active = false,
  compact = false,
}: {
  active?: boolean;
  compact?: boolean;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={false}
      animate={{ scale: active ? 1.05 : 1 }}
      whileHover={{ scale: 1.08 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={cx(
        "pointer-events-none relative inline-flex shrink-0 items-center justify-center",
        compact ? "size-[26px]" : "size-8",
      )}
    >
      <span
        className={cx(
          "pointer-events-none inline-flex shrink-0 items-center justify-center rounded-full transition-shadow duration-200",
          active && "ring-2 ring-accent-500/35",
        )}
      >
        <AgentAvatar
          config={botAvatar}
          size={26}
        />
      </span>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          x: active ? 2 : 0,
          y: active ? 1.5 : 0,
          rotate: active ? 8 : -4,
        }}
        transition={{ type: "spring", stiffness: 340, damping: 22 }}
        className="pointer-events-none absolute -end-0.5 -bottom-0.5 inline-flex items-center justify-center rounded-full bg-background-secondary-default p-[1.5px] shadow-2xs"
      >
        <AgentAvatar
          config={companionAvatar}
          size={16}
        />
      </motion.span>
    </motion.span>
  );
}

/**
 * Bespoke duotone architectural SVG icon suite for the navigation rail & mobile drawer.
 * Each glyph pairs a soft translucent geometric backplate with crisp 1.65px strokes.
 */
export function RailModuleIcon({
  moduleId,
  active = false,
  className,
  compact = false,
}: {
  moduleId: DesktopNavigationIconId;
  active?: boolean;
  className?: string;
  compact?: boolean;
}) {
  if (moduleId === "bots") {
    return <AnimatedBotRailIcon active={active} compact={compact} />;
  }

  const fillAlpha = active ? 0.22 : 0.11;
  const svgClass = cx("size-[23px] shrink-0 transition-transform duration-200", className);

  switch (moduleId) {
    case "chat":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <path
            d="M3.2 6.2C3.2 4.55 4.55 3.2 6.2 3.2H17.8C19.45 3.2 20.8 4.55 20.8 6.2V14.4C20.8 16.05 19.45 17.4 17.8 17.4H10.5L6.1 20.6C5.3 21.18 4.2 20.6 4.2 19.6V17.35C3.58 16.92 3.2 16.2 3.2 15.4V6.2Z"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.8L12.95 9.45L15.6 10.4L12.95 11.35L12 14L11.05 11.35L8.4 10.4L11.05 9.45L12 6.8Z"
            fill="currentColor"
          />
        </svg>
      );

    case "tasks":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="3"
            y="3.5"
            width="18"
            height="17"
            rx="4"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M9 4.2V19.8M15 4.2V19.8" stroke="currentColor" strokeWidth="1.45" strokeOpacity="0.45" />
          <path
            d="M6 7.8V12.8M12 7.8V15.4M18 7.8V11.2"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "images":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="3"
            y="3.8"
            width="18"
            height="16.4"
            rx="4"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M3.8 16.6L8.7 11.5C9.28 10.9 10.24 10.9 10.82 11.5L14.1 14.9L16 12.95C16.58 12.35 17.52 12.35 18.1 12.95L20.3 15.2"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 7.2L16.58 8.85L18.22 9.42L16.58 10L16 11.65L15.42 10L13.78 9.42L15.42 8.85L16 7.2Z"
            fill="currentColor"
          />
        </svg>
      );

    case "automation":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <circle cx="12" cy="12" r="8.6" fill="currentColor" fillOpacity={fillAlpha} />
          <path
            d="M19.8 10A8.2 8.2 0 1 0 17.3 18.2"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M12.4 7.3L9.3 12.1H12.4L11.6 16.7L14.9 11.7H11.8L12.4 7.3Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <circle cx="18.7" cy="16.4" r="1.7" fill="currentColor" />
        </svg>
      );

    case "knowledge":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <path
            d="M12 5.6C9.9 4.2 6.8 3.8 3.6 4.45C3.15 4.54 2.8 4.94 2.8 5.4V17.9C2.8 18.5 3.38 18.95 3.96 18.82C7.05 18.18 9.95 18.62 12 20C14.05 18.62 16.95 18.18 20.04 18.82C20.62 18.95 21.2 18.5 21.2 17.9V5.4C21.2 4.94 20.85 4.54 20.4 4.45C17.2 3.8 14.1 4.2 12 5.6Z"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path d="M12 5.8V19.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M5.8 8.9H9.2M5.8 12.3H9.2M14.8 8.9H18.2M14.8 12.3H18.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "subscriptions":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="4.6"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M7.9 8.6C12.1 8.6 15.5 12 15.5 16.2M7.9 12.3C10 12.3 11.8 14.1 11.8 16.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="8.2" cy="16" r="1.45" fill="currentColor" />
        </svg>
      );

    case "plugins":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <path
            d="M5.5 8H18.5V12C18.5 14.95 16.1 17.35 13.15 17.35H10.85C7.9 17.35 5.5 14.95 5.5 12V8Z"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M8.8 3.2V8M15.2 3.2V8M12 17.35V21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12.2" r="1.55" fill="currentColor" />
        </svg>
      );

    case "apps":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="7.4"
            height="7.4"
            rx="2.2"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="3.2"
            y="13.4"
            width="7.4"
            height="7.4"
            rx="2.2"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="13.4"
            y="13.4"
            width="7.4"
            height="7.4"
            rx="2.2"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <rect
            x="13.8"
            y="3.1"
            width="6.9"
            height="6.9"
            rx="2.1"
            transform="rotate(7 17.2 6.5)"
            fill="currentColor"
            fillOpacity={active ? 0.34 : 0.18}
            stroke="currentColor"
            strokeWidth="1.75"
          />
        </svg>
      );

    case "tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <path
            d="M10.4 2.8L12.45 8.55L18.2 10.6L12.45 12.65L10.4 18.4L8.35 12.65L2.6 10.6L8.35 8.55L10.4 2.8Z"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M18 14L18.95 16.45L21.4 17.4L18.95 18.35L18 20.8L17.05 18.35L14.6 17.4L17.05 16.45L18 14Z"
            fill="currentColor"
            fillOpacity={0.28}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={svgClass} aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="7.5"
            fill="currentColor"
            fillOpacity={fillAlpha}
            stroke="currentColor"
            strokeWidth="1.65"
          />
        </svg>
      );
  }
}
