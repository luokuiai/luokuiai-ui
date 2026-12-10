'use client'

import { useState, type CSSProperties } from 'react'
import { RiAddLine, RiImage2Line, RiPaletteLine, RiSparklingLine, RiUpload2Line } from '@remixicon/react'
import { Button, Switch } from '@luokui/ui'
import { DirectoryCard } from '@luokui/ui/components/application/directory-card/directory-card.tsx'
import { ModuleHero } from '@luokui/ui/components/application/module-hero/module-hero.tsx'
import { SettingsAppearance } from '@luokui/ui/components/application/settings/settings-appearance.tsx'
import {
  ACCENT_SHADES, accentSeedHex, DEFAULT_ACCENT_HUE, rampFor, TAILWIND_RAMPS, type AccentSelection,
} from '@luokui/ui/components/application/theme/accent.ts'
import { applyTheme, useThemeMode, type ThemeMode } from '@luokui/ui/components/application/theme/theme-toggle.tsx'

const themes = [
  { value: 'light', label: '浅色' },
  { value: 'dark', label: '深色' },
] satisfies { value: ThemeMode; label: string }[]

const presets = [
  { value: DEFAULT_ACCENT_HUE, label: '默认蓝', color: TAILWIND_RAMPS.blue[500] },
  { value: 'violet', label: '暮紫', color: TAILWIND_RAMPS.violet[500] },
  { value: 'teal', label: '海青', color: TAILWIND_RAMPS.teal[500] },
  { value: 'orange', label: '杏橙', color: TAILWIND_RAMPS.orange[500] },
] as const

export function ModuleDirectoryExamples() {
  const theme = useThemeMode()
  const [accent, setAccent] = useState<AccentSelection>({ kind: 'preset', hue: DEFAULT_ACCENT_HUE })
  const [feedback, setFeedback] = useState('')
  const [drafts, setDrafts] = useState(0)
  const [imports, setImports] = useState(0)
  const [opens, setOpens] = useState(0)
  const [enabled, setEnabled] = useState(false)
  const [checks, setChecks] = useState(0)
  const [appearanceVisits, setAppearanceVisits] = useState(0)
  const ramp = rampFor(accent)
  const accentStyle = ramp
    ? Object.fromEntries(ACCENT_SHADES.map(shade => [`--color-accent-${shade}`, ramp[shade]])) as CSSProperties
    : undefined

  return <div className="docs-module-examples" style={accentStyle}>
    <section aria-labelledby="hero-example">
      <h2 id="hero-example">模块头图</h2>
      <ModuleHero
        className="docs-module-hero"
        title="创作工具"
        headingAs="h3"
        art={{ light: '/carousel/sunrise.webp', dark: '/ai-chat/gallery/cloud-crown.webp' }}
        eyebrow="创作工作台"
        description="检查素材并调整工作台的外观。切换浅色和深色时，头图会使用不同的插画。"
        icon={<RiSparklingLine size={26} />}
        actions={<>
          <Button size="small" leadingIcon={RiAddLine} onClick={() => setDrafts(count => count + 1)}>新建草稿</Button>
          <Button size="small" variant="secondary" leadingIcon={RiUpload2Line} onClick={() => setImports(count => count + 1)}>导入素材</Button>
        </>}
        meta={<span role="status">已创建 {drafts} 份草稿 · 已导入 {imports} 份素材</span>}
      />
    </section>

    <section aria-labelledby="directory-example">
      <h2 id="directory-example">目录卡片</h2>
      <div className="docs-directory-cards">
        <DirectoryCard
          title="素材检查"
          icon={<RiImage2Line size={20} />}
          metadata="图像工具 · 手动与自动检查"
          description="检查上传的图片尺寸与格式。打开卡片可查看检查详情。"
          primaryAction={{ onClick: () => setOpens(count => count + 1) }}
          trailingAction={<Switch aria-label="自动检查" isSelected={enabled} onChange={setEnabled} />}
          footer={<div className="docs-directory-footer">
            <span role="status">详情打开 {opens} 次 · 自动检查{enabled ? '已开启' : '已关闭'} · 检查已运行 {checks} 次</span>
            <Button size="small" variant="secondary" onClick={() => setChecks(count => count + 1)}>运行检查</Button>
          </div>}
        />
        <DirectoryCard
          title="外观设置"
          icon={<RiPaletteLine size={20} />}
          metadata="工作台偏好"
          description="前往外观面板，调整色彩模式、强调色预设或自定义色。"
          primaryAction={{ href: '#appearance-example', onClick: () => setAppearanceVisits(count => count + 1) }}
          footer={<div className="docs-directory-footer"><span role="status">面板访问 {appearanceVisits} 次</span></div>}
        />
      </div>
    </section>

    <section aria-labelledby="appearance-example" className="docs-appearance-example">
      <h2 id="appearance-example">受控外观设置</h2>
      <SettingsAppearance
        themeOptions={themes}
        themeValue={theme}
        onThemeChange={value => applyTheme(value, { persist: false })}
        accentPresets={presets}
        accentValue={accent.kind === 'preset' ? accent.hue : null}
        onAccentChange={hue => {
          setAccent({ kind: 'preset', hue })
          setFeedback('已应用强调色预设')
        }}
        onResetAccent={() => {
          setAccent({ kind: 'preset', hue: DEFAULT_ACCENT_HUE })
          setFeedback('已恢复默认强调色')
        }}
        customColor={{
          value: accentSeedHex(accent),
          onChange: hex => {
            setAccent({ kind: 'custom', hex })
            setFeedback(`已应用自定义强调色 ${hex.toUpperCase()}`)
          },
        }}
        feedback={feedback}
      />
    </section>
  </div>
}
