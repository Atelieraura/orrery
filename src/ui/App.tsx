import { useEffect, useState } from 'react'
import { I18n } from '../core/I18n'
import { PromptModule } from '../core/PromptModule'
import { Clipboard } from '../core/Clipboard'
import { modules } from '../data/modules'
import { Orrery } from './Orrery'
import { PromptCard } from './PromptCard'

const stored = () => { try { return localStorage.getItem('lang') === 'fa' ? 'fa' : 'en' } catch { return 'en' } }

export function App() {
  const [i18n, setI18n] = useState(() => new I18n(stored()))
  const [mix, setMix] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const t = i18n.t

  useEffect(() => {
    document.documentElement.lang = i18n.lang
    document.documentElement.dir = i18n.dir
    try { localStorage.setItem('lang', i18n.lang) } catch { /* private mode */ }
  }, [i18n])

  const toggle = (id: string) => { setCopied(false); setMix(m => m.includes(id) ? m.filter(x => x !== id) : [...m, id]) }
  const copyMix = async () => setCopied(await Clipboard.copy(PromptModule.compose(modules.filter(m => mix.includes(m.id)))))

  return (
    <>
      <header>
        <span className="brand" dir="ltr"><img src="./logo.svg" alt="" width="32" height="32" />Orrery</span>
        <button onClick={() => setI18n(i18n.next())}>{t.other}</button>
      </header>
      <main>
        <section className="hero">
          <Orrery count={modules.length} />
          <h1>{t.title}</h1>
          <p>{t.lead}</p>
          <p className="soft">{t.how}</p>
        </section>
        <section className="grid">
          {modules.map(m => <PromptCard key={m.id} item={m} i18n={i18n} picked={mix.includes(m.id)} onPick={() => toggle(m.id)} />)}
        </section>
      </main>
      <footer>{t.note}</footer>
      {mix.length > 0 && (
        <div className="tray">
          <button className="primary" onClick={copyMix}>{copied ? t.done : `${t.mix} (${mix.length.toLocaleString(i18n.lang)})`}</button>
          <button onClick={() => setMix([])}>{t.clear}</button>
        </div>
      )}
    </>
  )
}
