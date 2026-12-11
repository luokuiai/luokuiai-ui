"use client";

import { useState } from "react";
import { DesktopNavigationItem, DesktopNavigationRail, type DesktopNavigationIconId } from "@luokui/ui/desktop-layout";

const items = [
  ["chat", "对话"], ["bots", "Bot"], ["tasks", "任务"], ["images", "生图"], ["automation", "自动化"],
  ["knowledge", "知识"], ["subscriptions", "订阅"], ["plugins", "插件"], ["apps", "应用"], ["tools", "技能"],
] as const satisfies readonly (readonly [DesktopNavigationIconId, string])[];

export default function DesktopNavigationExample() {
  const [selected, select] = useState<DesktopNavigationIconId>("chat");
  return <main className="space-y-4 p-6">
    <h1>桌面导航</h1>
    <DesktopNavigationRail aria-label="桌面导航">
      {items.map(([icon,label]) => <DesktopNavigationItem key={icon} icon={icon} label={label} aria-label={label}
        aria-current={selected === icon ? "page" : undefined} groupStart={icon === "knowledge" || icon === "plugins"}
        unread={icon === "subscriptions" && selected !== icon} onClick={() => select(icon)} />)}
    </DesktopNavigationRail>
  </main>;
}
