import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import JokeCard from '@/components/JokeCard.vue'

const mockJoke = {
  id: 1,
  text: 'Тестовый анекдот',
  date: new Date('2024-01-01'),
  hasBadWords: false
}

describe('JokeCard.vue', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('отображает текст анекдота', () => {
    const wrapper = mount(JokeCard, {
      props: {
        id: mockJoke.id,
        jokeText: mockJoke.text,
        date: mockJoke.date,
        hasBadWords: mockJoke.hasBadWords
      }
    })

    expect(wrapper.text()).toContain('Тестовый анекдот')
  })

  it('форматирует дату правильно', () => {
    const wrapper = mount(JokeCard, {
      props: {
        id: mockJoke.id,
        jokeText: mockJoke.text,
        date: mockJoke.date,
        hasBadWords: mockJoke.hasBadWords
      }
    })

    expect(wrapper.text()).toContain('1 января 2024')
  })

  it('показывает иконку возрастного ограничения при наличии плохих слов', () => {
    const wrapper = mount(JokeCard, {
      props: {
        id: mockJoke.id,
        jokeText: mockJoke.text,
        date: mockJoke.date,
        hasBadWords: true
      }
    })

    expect(wrapper.find('img[alt="Возрастное ограничение"]').exists()).toBe(true)
  })
})
