import { useSyncExternalStore } from 'react'
import { Engine } from '../game/engine'

export const engine = new Engine()
;(window as unknown as { bikeland: Engine }).bikeland = engine

export function useEngine() {
  useSyncExternalStore(engine.subscribe, engine.getVersion)
  return engine
}
