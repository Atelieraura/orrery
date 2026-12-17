import { lazy, Suspense, useState } from 'react'
import type { PromptModule } from '../core/PromptModule'
import type { I18n } from '../core/I18n'
import { Clipboard } from '../core/Clipboard'
import { about } from '../data/about'

const CodeView = lazy(() => import('./CodeView'))

interface Props { item: PromptModule; i18n: I18n; picked: boolean; onPick: () => void }

export function PromptCard({ item, i18n, picked, onPick }: Props) {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<'copy' | 'done' | 'fail'>('copy')
  const t = i18n.t
  const text = item.render()

  const copy = async () => {
    setState((await Clipboard.copy(text)) ? 'done' : 'fail')
    setTimeout(() => setState('copy'), 1800)
  }
  const preview = <pre className={open ? 'code open' : 'code'} dir="ltr">{text}</pre>

  return (
    <article className={picked ? 'card picked' : 'card'}>
      <h2 dir="ltr">{item.title}</h2>
      <ul>{item.tags.map(tag => <li key={tag}>{i18n.tag(tag)}</li>)}</ul>
      <p className="about">{about[item.id]?.[i18n.lang]}</p>
      {open ? <Suspense fallback={preview}><CodeView value={text} /></Suspense> : preview}
      <div className="actions">
        <button className="primary" onClick={copy}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{state === 'done' ? <path d="M4 12l5 5L20 6" /> : <path d="M9 9h11v11H9zM5 15H4V4h11v1" />}</svg>
          <span aria-live="polite">{t[state]}</span>
        </button>
        <button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? t.less : t.read}</button>
        <button onClick={onPick} aria-pressed={picked}>{picked ? t.remove : t.add}</button>
      </div>
    </article>
  )
}
