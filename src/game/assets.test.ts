// Réseau capricieux : un téléchargement figé est coupé et relancé, un téléchargement lent est laissé tranquille.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { STALL_S, download, withRetry } from './assets'

beforeEach(() => { vi.useFakeTimers() })
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })

/** Réponse qui envoie un octet toutes les `every` secondes, `count` fois, puis se termine (ou se fige si `freeze`). */
const reply = (signal: AbortSignal, every: number, count: number, freeze = false) => new Response(new ReadableStream({
  start(c) {
    signal.addEventListener('abort', () => c.error(signal.reason))
    for (let i = 1; i <= count; i++) setTimeout(() => { c.enqueue(new Uint8Array([i])); if (i === count && !freeze) c.close() }, i * every * 1000)
  },
}))

describe('téléchargement des images', () => {
  it('figé au milieu : coupé, puis réussi au deuxième essai', async () => {
    let calls = 0
    vi.stubGlobal('fetch', async (_: string, o: RequestInit) => reply(o.signal!, 1, 3, ++calls === 1))
    const blob = withRetry(() => download('a.webp'))
    await vi.advanceTimersByTimeAsync((3 + STALL_S - 2) * 1000)
    expect(calls).toBe(1)
    await vi.advanceTimersByTimeAsync(10_000)
    expect((await blob).size).toBe(3)
    expect(calls).toBe(2)
  })

  it('lent mais vivant : jamais coupé, et un autre fichier qui attend son tour non plus', async () => {
    let calls = 0
    vi.stubGlobal('fetch', async (url: string, o: RequestInit) => { calls++; return url === 'lent' ? reply(o.signal!, STALL_S - 2, 6) : reply(o.signal!, 40, 1) })
    const both = Promise.all([download('lent'), download('en-attente')])
    await vi.advanceTimersByTimeAsync(70_000)
    expect((await both).map((b) => b.size)).toEqual([6, 1])
    expect(calls).toBe(2)
  })
})
