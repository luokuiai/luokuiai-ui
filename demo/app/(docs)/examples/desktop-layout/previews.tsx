'use client'

import { useRef, useState } from 'react'
import { RiChat3Line, RiPuzzleLine, RiSearchLine, RiSettings3Line, RiTimerLine } from '@remixicon/react'
import { Button, Input, NativeSelect, Switch } from '@luokui/ui'
import { DesktopNavigationItem, DesktopNavigationRail } from '@luokui/ui/desktop-layout'

const destinations = [
  { label: 'AI 对话', icon: RiChat3Line },
  { label: '插件', icon: RiPuzzleLine },
  { label: '自动化任务', icon: RiTimerLine },
]
const presets = ['代码审查', '资料整理', '任务规划']

export function DesktopLayoutExample() {
  const [page, setPage] = useState('设置')
  const [workSteps, setWorkSteps] = useState('auto')
  const [developerTools, setDeveloperTools] = useState(false)
  const [query, setQuery] = useState('')
  const [shortcut, setShortcut] = useState('Ctrl+K')
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const visiblePresets = presets.filter(preset => preset.includes(query.trim()))

  return <section className="docs-desktop-preview" aria-label="桌面布局示例">
    <DesktopNavigationRail aria-label="工作台主导航" brand={<img src="/luokui-ai-logo.png" width={24} height={24} alt="LUOKUI AI" />}
      footer={<DesktopNavigationItem aria-label="设置" title="设置" aria-current={page === '设置' ? 'page' : undefined} onClick={() => setPage('设置')}>
        <RiSettings3Line aria-hidden />
      </DesktopNavigationItem>}>
      {destinations.map(({ label, icon: Icon }) => (
        <DesktopNavigationItem key={label} aria-label={label} title={label} aria-current={page === label ? 'page' : undefined} onClick={() => setPage(label)}>
          <Icon aria-hidden />
        </DesktopNavigationItem>
      ))}
    </DesktopNavigationRail>
    <section className="docs-desktop-panel" aria-labelledby="desktop-preview-title">
      <h2 id="desktop-preview-title">{page}</h2>
      {page === '设置' ? <>
        <div className="docs-desktop-row">
          <label htmlFor="demo-work-steps">工作步骤</label>
          <NativeSelect id="demo-work-steps" size="sm" value={workSteps} onChange={event => setWorkSteps(event.currentTarget.value)}>
            <option value="auto">自动收起</option>
            <option value="expanded">始终展开</option>
          </NativeSelect>
        </div>
        <div className="docs-desktop-row">
          <span id="demo-work-view">显示代码工作视图</span>
          <Switch aria-labelledby="demo-work-view" isSelected={developerTools} onChange={setDeveloperTools} className="min-h-8" />
        </div>
        <div className="docs-desktop-row">
          <span>搜索快捷键 <kbd>{shortcut}</kbd></span>
          <Button variant="secondary" size="small" ref={trigger} onClick={() => dialog.current?.showModal()}>编辑快捷键</Button>
        </div>
        <div className="docs-desktop-presets">
          <Input type="search" label="Agent 预设" placeholder="搜索预设" value={query} onChange={setQuery} leadingIcon={RiSearchLine} />
          {visiblePresets.length ? <ul aria-label="匹配的预设">{visiblePresets.map(preset => <li key={preset}>{preset}</li>)}</ul> : <p role="status">没有匹配的预设</p>}
        </div>
      </> : <p>当前页面由宿主导航状态决定。</p>}
    </section>
    <dialog ref={dialog} className="docs-desktop-dialog" aria-labelledby="desktop-shortcut-title" onClose={() => trigger.current?.focus()}>
      <h2 id="desktop-shortcut-title">搜索快捷键</h2>
      <form method="dialog">
        <Button type="submit" variant="secondary" size="small">取消</Button>
        <Button type="submit" size="small" onClick={() => setShortcut('Ctrl+Shift+K')}>改用 Ctrl+Shift+K</Button>
      </form>
    </dialog>
  </section>
}
