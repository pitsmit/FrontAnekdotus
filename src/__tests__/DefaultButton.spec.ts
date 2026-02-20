import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import DefaultButton from '@/components/DefaultButton.vue'

describe('DefaultButton.vue', () => {
  it('рендерится с текстом', () => {
    const wrapper = mount(DefaultButton, {
      slots: {
        default: 'Нажми меня'
      }
    })

    expect(wrapper.text()).toContain('Нажми меня')
  })

  it('эмитит событие click при нажатии', async () => {
    const wrapper = mount(DefaultButton)

    await wrapper.trigger('click')

    expect(wrapper.emitted().click).toBeTruthy()
  })
})
