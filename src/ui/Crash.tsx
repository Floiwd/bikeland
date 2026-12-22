import { Component, type ReactNode } from 'react'

/** Écran de secours : la partie est sauvegardée, il suffit de relancer. */
export function CrashScreen({ text }: { text: string }) {
  return (
    <div className="loading">
      <b>BikeLand</b>
      <span>{text}</span>
      <button className="btn gold" style={{ width: 'auto', justifySelf: 'center', alignSelf: 'center' }} onClick={() => location.reload()}>Relancer le jeu</button>
    </div>
  )
}

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(err: unknown) { console.error(err) }
  render() {
    return this.state.failed ? <CrashScreen text="Un problème est survenu. Ta partie est sauvegardée." /> : this.props.children
  }
}
