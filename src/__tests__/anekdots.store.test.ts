import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAnekdotsStore, AnekdotCollection } from '@/stores/anekdots.store'
import { apiClient } from '@/services/api-client.ts'
import { Anekdot } from '@/models/Anekdot'

vi.mock('@/services/api-client.ts', () => ({
  apiClient: {
    getAnekdots: vi.fn(),
    getFavourites: vi.fn(),
    createAnekdot: vi.fn(),
    deleteAnekdot: vi.fn(),
    updateAnekdot: vi.fn(),
    addToFavourites: vi.fn(),
    removeFromFavourites: vi.fn()
  }
}))

describe('anekdots.store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()

    ;(apiClient.getAnekdots as any).mockResolvedValue([])
    ;(apiClient.getFavourites as any).mockResolvedValue([])
    ;(apiClient.createAnekdot as any).mockResolvedValue({
      data: {
        text: 'Новый анекдот',
        hasBadWords: false,
        lastModifiedDate: new Date().toISOString(),
        id: 1
      }
    })
    ;(apiClient.deleteAnekdot as any).mockResolvedValue({})
    ;(apiClient.updateAnekdot as any).mockResolvedValue({
      data: {
        text: 'Обновленный текст',
        hasBadWords: false,
        lastModifiedDate: new Date().toISOString(),
        id: 1
      }
    })
    ;(apiClient.addToFavourites as any).mockResolvedValue({})
    ;(apiClient.removeFromFavourites as any).mockResolvedValue({})
  })

  it('добавляет анекдот', async () => {
    const store = useAnekdotsStore()

    const mockAnekdot = {
        data: {
          text: 'Новый анекдот',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: 1
        }
      }
    ;(apiClient.createAnekdot as any).mockResolvedValue(mockAnekdot)

    const result = await store.addAnekdot('Новый анекдот', AnekdotCollection.FEED)

    expect(apiClient.createAnekdot).toHaveBeenCalledWith('Новый анекдот')
    expect(store.feed).toHaveLength(1)
    expect(store.feed[0]?.text).toBe('Новый анекдот')
    expect(result).toBeInstanceOf(Anekdot)
  })

  it('удаляет анекдот', async () => {
    const store = useAnekdotsStore()

    const mockAnekdot = {
        data: {
          text: 'Анекдот для удаления',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: 1
        }
      }
    ;(apiClient.createAnekdot as any).mockResolvedValue(mockAnekdot)
    await store.addAnekdot('Анекдот для удаления', AnekdotCollection.FEED)

    const anekdotId = store.feed[0]?.id

    await store.removeAnekdot(anekdotId || 1)

    expect(apiClient.deleteAnekdot).toHaveBeenCalledWith(anekdotId)
    expect(store.feed).toHaveLength(0)
  })

  it('редактирует анекдот', async () => {
    const store = useAnekdotsStore()

    const mockAnekdot = {
        data: {
          text: 'Старый текст',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: 1
        }
      }
    ;(apiClient.createAnekdot as any).mockResolvedValue(mockAnekdot)
    await store.addAnekdot('Старый текст', AnekdotCollection.FEED)

    const anekdotId = store.feed[0]?.id

    const updatedMock = {
        data: {
          text: 'Новый текст',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: anekdotId
        }
      }
    ;(apiClient.updateAnekdot as any).mockResolvedValue(updatedMock)

    await store.editAnekdot(anekdotId || 1, 'Новый текст')

    expect(apiClient.updateAnekdot).toHaveBeenCalledWith(anekdotId, 'Новый текст')
    expect(store.feed[0]?.text).toBe('Новый текст')
  })

  it('добавляет анекдот в избранное', async () => {
    const store = useAnekdotsStore()

    const mockAnekdot = {
        data: {
          text: 'Анекдот для избранного',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: 1
        }
      }
    ;(apiClient.createAnekdot as any).mockResolvedValue(mockAnekdot)
    await store.addAnekdot('Анекдот для избранного', AnekdotCollection.FEED)

    const anekdotId = store.feed[0]?.id

    await store.addToFavourites(anekdotId || 1)

    expect(apiClient.addToFavourites).toHaveBeenCalledWith(anekdotId)
    expect(store.favourites).toHaveLength(1)
    expect(store.favourites[0]?.id).toBe(anekdotId)
  })

  it('удаляет из избранного', async () => {
    const store = useAnekdotsStore()

    const mockAnekdot = {
        data: {
          text: 'Анекдот в избранном',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: 1
        }
      }
    ;(apiClient.createAnekdot as any).mockResolvedValue(mockAnekdot)
    await store.addAnekdot('Анекдот в избранном', AnekdotCollection.FAVOURITES)

    const anekdotId = store.favourites[0]?.id

    await store.removeFromFavourites(anekdotId || 1)

    expect(apiClient.removeFromFavourites).toHaveBeenCalledWith(anekdotId)
    expect(store.favourites).toHaveLength(0)
  })

  it('переключает избранное', async () => {
    const store = useAnekdotsStore()

    const mockAnekdot = {
        data: {
          text: 'Анекдот для переключения',
          hasBadWords: false,
          lastModifiedDate: new Date().toISOString(),
          id: 1
        }
      }
    ;(apiClient.createAnekdot as any).mockResolvedValue(mockAnekdot)
    await store.addAnekdot('Анекдот для переключения', AnekdotCollection.FEED)

    const anekdotId = store.feed[0]?.id

    // Добавляем в избранное
    await store.toggleFavourite(anekdotId || 1)
    expect(apiClient.addToFavourites).toHaveBeenCalledWith(anekdotId)
    expect(store.isFavourite(anekdotId || 1)).toBe(true)

    // Убираем из избранного
    await store.toggleFavourite(anekdotId || 1)
    expect(apiClient.removeFromFavourites).toHaveBeenCalledWith(anekdotId)
    expect(store.isFavourite(anekdotId || 1)).toBe(false)
  })

  it('переключает активную коллекцию', () => {
    const store = useAnekdotsStore()

    expect(store.activeCollection).toBe(AnekdotCollection.FEED)

    store.switchToFavourites()
    expect(store.activeCollection).toBe(AnekdotCollection.FAVOURITES)

    store.switchToFeed()
    expect(store.activeCollection).toBe(AnekdotCollection.FEED)

    store.setActiveCollection(AnekdotCollection.FAVOURITES)
    expect(store.activeCollection).toBe(AnekdotCollection.FAVOURITES)
  })

  it('очищает коллекцию', () => {
    const store = useAnekdotsStore()

    store.feed.push(
      new Anekdot('Анекдот 1', false, new Date(), 1),
      new Anekdot('Анекдот 2', false, new Date(), 2)
    )

    expect(store.feed).toHaveLength(2)

    store.clearAnekdots(AnekdotCollection.FEED)

    expect(store.feed).toHaveLength(0)
  })

  it('получает анекдот по ID', () => {
    const store = useAnekdotsStore()

    const testAnekdot = new Anekdot('Тестовый анекдот', false, new Date(), 42)
    store.feed.push(testAnekdot)

    const foundAnekdot = store.getAnekdotById(42)

    expect(foundAnekdot?.text).toBe('Тестовый анекдот')
  })

  it('сортирует анекдоты по дате', () => {
    const store = useAnekdotsStore()

    const olderDate = new Date('2024-01-01')
    const newerDate = new Date('2024-01-02')

    store.feed = [
      new Anekdot('Старый анекдот', false, olderDate, 1),
      new Anekdot('Новый анекдот', false, newerDate, 2)
    ]

    store.setCollection(AnekdotCollection.FEED, store.feed)

    expect(store.feed[0]?.id).toBe(2)
    expect(store.feed[1]?.id).toBe(1)
  })

  it('возвращает строку ошибки при добавлении анекдота', async () => {
    const store = useAnekdotsStore()

    const errorMessage = 'Ошибка при создании анекдота'
    ;(apiClient.createAnekdot as any).mockResolvedValue(errorMessage)

    const result = await store.addAnekdot('Некорректный анекдот', AnekdotCollection.FEED)

    expect(result).toBe(errorMessage)
    expect(store.feed).toHaveLength(0)
  })
})
