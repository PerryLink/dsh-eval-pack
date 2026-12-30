import type { Context } from '@deepseek-ai/cordis'
import { createTools } from './tools.js'
export const name = 'dsh-eval-pack'
export const inject = ['tools']
export async function apply(ctx: Context): Promise<void> {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted) return
  const registerAll = (): Array<() => void> => {
    const disposers: Array<() => void> = []
    for (const tool of createTools()) {
      const dispose = ctx.tools.register(tool)
      if (typeof dispose === 'function') disposers.push(dispose)
    }
    return disposers
  }
  if (typeof ctx.effect === 'function') {
    ctx.effect(() => {
      const disposers = registerAll()
      return () => {
        for (let i = disposers.length - 1; i >= 0; i--) disposers[i]?.()
      }
    }, 'dsh-eval-pack: tools')
  } else {
    registerAll()
  }
}
