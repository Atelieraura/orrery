export class Clipboard {
  static async copy(text: string): Promise<boolean> {
    try { await navigator.clipboard.writeText(text); return true } catch { /* fallback below */ }
    const area = document.createElement('textarea')
    area.value = text
    area.readOnly = true
    document.body.append(area)
    area.select()
    const ok = document.execCommand('copy')
    area.remove()
    return ok
  }
}
