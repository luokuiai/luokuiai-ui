import {
  RiBarChartBoxLine,
  RiChatAiLine,
  RiCodeSSlashLine,
  RiFlaskLine,
  RiGroupLine,
  RiHome5Line,
  RiImageAiLine,
  RiKanbanView2,
  RiLayoutGridLine,
  RiSettings3Line,
} from "@remixicon/react";

/** Stable icon resources for the ten destinations in the desktop navigation rail. */
export const DesktopNavigationHomeIcon = RiHome5Line;
export const DesktopNavigationChatIcon = RiChatAiLine;
export const DesktopNavigationAgentsIcon = RiGroupLine;
export const DesktopNavigationCodeIcon = RiCodeSSlashLine;
export const DesktopNavigationImageIcon = RiImageAiLine;
export const DesktopNavigationUsageIcon = RiBarChartBoxLine;
export const DesktopNavigationProjectsIcon = RiKanbanView2;
export const DesktopNavigationLabIcon = RiFlaskLine;
export const DesktopNavigationComponentsIcon = RiLayoutGridLine;
export const DesktopNavigationSettingsIcon = RiSettings3Line;

export const desktopNavigationIcons = {
  home: DesktopNavigationHomeIcon,
  chat: DesktopNavigationChatIcon,
  agents: DesktopNavigationAgentsIcon,
  code: DesktopNavigationCodeIcon,
  image: DesktopNavigationImageIcon,
  usage: DesktopNavigationUsageIcon,
  projects: DesktopNavigationProjectsIcon,
  lab: DesktopNavigationLabIcon,
  components: DesktopNavigationComponentsIcon,
  settings: DesktopNavigationSettingsIcon,
} as const;

export type DesktopNavigationIcon = (typeof desktopNavigationIcons)[keyof typeof desktopNavigationIcons];
