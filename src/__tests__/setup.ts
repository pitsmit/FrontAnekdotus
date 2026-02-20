import { config } from '@vue/test-utils'
import { vi } from 'vitest'

globalThis.Storage.prototype.setItem = vi.fn()
globalThis.Storage.prototype.getItem = vi.fn()
globalThis.Storage.prototype.removeItem = vi.fn()

config.global.mocks = {
  $t: (msg: string) => msg
}
