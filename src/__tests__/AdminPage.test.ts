import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import AdminPage from '@/views/AdminPage.vue'
import { usePersonStore } from '@/stores/person.store'

describe('AdminPage.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('показывает кнопку добавления анекдота', () => {
    const wrapper = mount(AdminPage)

    expect(wrapper.text()).toContain('Добавить анекдот')
  })

  it('показывает кнопку выхода', () => {
    const wrapper = mount(AdminPage)

    expect(wrapper.text()).toContain('Выйти')
  })

  it('показывает имя админа при авторизации', async () => {
    const store = usePersonStore()
    store.loginAdmin('admin123', 'token123')

    const wrapper = mount(AdminPage)

    expect(wrapper.text()).toContain('admin123')
  })

  it('открывает модальное окно добавления при клике на кнопку', async () => {
    const wrapper = mount(AdminPage)

    // изначально скрыто
    expect(wrapper.find('[class*="modal"]').exists()).toBe(false)

    // Нажатие
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('Загрузить')
  })
})
