import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import ModalWindow from '@/components/ModalWindow.vue'

describe('ModalWindow.vue', () => {
  it('рендерит слот', () => {
    const wrapper = mount(ModalWindow, {
      slots: {
        default: '<div>Содержимое модалки</div>'
      }
    })

    expect(wrapper.text()).toContain('Содержимое модалки')
  })

  it('эмитит close при клике на overlay', async () => {
    const wrapper = mount(ModalWindow)

    await wrapper.find('.modal-overlay').trigger('click')

    expect(wrapper.emitted().close).toBeTruthy()
  })
})
