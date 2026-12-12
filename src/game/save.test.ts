import { describe, expect, it } from 'vitest'
import { newGame, serialize } from './state'
import { buildBackup, checksum, exportCode, parseImport, validate } from './save'

describe('sauvegarde', () => {
  it('refuse une copie tronquée ou abîmée', () => {
    const s = newGame()
    s.money = 4321
    const json = serialize(s)
    expect(validate(json)!.money).toBe(4321)
    expect(validate(json.slice(0, json.length - 20))).toBeNull()
    expect(validate(json.replace('"money":4321', '"money":"abc"'))!.money).toBe(newGame().money)
    expect(validate(JSON.stringify({ ...JSON.parse(json), day: 0 }))).toBeNull()
    expect(checksum(json)).not.toBe(checksum(json + ' '))
  })

  it('fichier de sauvegarde : aller-retour', async () => {
    const s = newGame()
    s.money = 999
    const plan = await parseImport(JSON.stringify(buildBackup(s)))
    expect(plan!.states.alpes.money).toBe(999)
    const bad = buildBackup(s)
    bad.saves.alpes.json = bad.saves.alpes.json.replace('999', '998')
    expect(await parseImport(JSON.stringify(bad))).toBeNull()
  })

  it('code BKL2 et ancien code BKL1', async () => {
    const s = newGame()
    s.gems = 77
    const plan = await parseImport(await exportCode(s))
    expect(plan!.states.alpes.gems).toBe(77)
    // ancien code BKL1 (v0.11)
    const stream = new Blob([serialize(s)]).stream().pipeThrough(new CompressionStream('gzip'))
    const bytes = new Uint8Array(await new Response(stream).arrayBuffer())
    let bin = ''
    for (const b of bytes) bin += String.fromCharCode(b)
    const old = 'BKL1-' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    expect((await parseImport(old))!.states.alpes.gems).toBe(77)
    // ancienne sauvegarde brute (localStorage v0.11)
    expect((await parseImport(serialize(s)))!.states.alpes.gems).toBe(77)
    expect(await parseImport('n’importe quoi')).toBeNull()
  })
})
