import { defineStore } from 'pinia'
import { Anekdot } from '@/models/Anekdot'
import { ref, computed, onMounted } from 'vue'
import { apiClient } from "@/services/api-client.ts"

export enum AnekdotCollection {
  FEED = 'feed',
  FAVOURITES = 'favourites'
}

export const useAnekdotsStore = defineStore('anekdots', () => {
  const feed = ref<Anekdot[]>([])
  const favourites = ref<Anekdot[]>([])
  const feedpage = ref(1);
  const favouritespage = ref(1);

  const activeCollection = ref<AnekdotCollection>(AnekdotCollection.FEED)

  onMounted(async () => {
    try {
      await loadFeed()
    } catch (error) {
      console.error('Ошибка загрузки анекдотов:', error)
    }
  })

  const getActiveCollection = computed(() => {
    return activeCollection.value === AnekdotCollection.FEED ? feed.value : favourites.value
  })

  const getAllAnekdots = computed(() => getActiveCollection.value)

  const getAnekdotById = computed(() => (id: number) => {
    const collection = getActiveCollection.value
    return collection.find(anekdot => anekdot.id === id)
  })

  const getAnekdotsCount = computed(() => getActiveCollection.value.length)

  const getFeedCount = computed(() => feed.value.length)
  const getFavouritesCount = computed(() => favourites.value.length)

  const getCollection = (collection: AnekdotCollection) => {
    return collection === AnekdotCollection.FEED ? feed.value : favourites.value
  }

  const setCollection = (collection: AnekdotCollection, newArray: Anekdot[]) => {
    if (collection === AnekdotCollection.FEED) {
      feed.value = [...newArray].sort((a, b) =>
        b.lastModifiedDate.getTime() - a.lastModifiedDate.getTime()
      )
    } else {
      favourites.value = [...newArray].sort((a, b) =>
        b.lastModifiedDate.getTime() - a.lastModifiedDate.getTime()
      )
    }
  }

  const incrementCurrentPage = () => {
    if (activeCollection.value === AnekdotCollection.FEED) {
      feedpage.value++
      return feedpage.value;
    }
    else {
      favouritespage.value++;
      return favouritespage.value;
    }
  }

  const loadMoreData = async () => {
    const page = incrementCurrentPage();
    if (activeCollection.value === AnekdotCollection.FEED) {
      try {
        const response = await apiClient.getAnekdots(page)
        feed.value.push(...response.map((item: any) =>
          new Anekdot(
            item.text,
            item.hasBadWords,
            new Date(item.lastModifiedDate),
            item.id
          )
        ))

        setCollection(activeCollection.value, feed.value)
      } catch (error) {
        console.error('Ошибка загрузки ленты:', error)
        throw error
      }
    }
    else {
      try {
        const response = await apiClient.getFavourites(page)
        favourites.value.push(...response.map((item: any) =>
          new Anekdot(
            item.text,
            item.hasBadWords || false,
            new Date(item.lastModifiedDate),
            item.id
          )
        ))

        setCollection(activeCollection.value, feed.value)
      } catch (error) {
        console.error('Ошибка загрузки избранного:', error)
        throw error
      }
    }
  }

  const addAnekdot = async (text: string, targetCollection?: AnekdotCollection) => {
    const anekdot = await apiClient.createAnekdot(text);

    if (typeof anekdot === 'string') {
      return anekdot;
    }

    const collection = targetCollection || activeCollection.value
    const currentArray = getCollection(collection)
    const newAnekdot = new Anekdot(anekdot.data.text, anekdot.data.hasBadWords, new Date(anekdot.data.lastModifiedDate), anekdot.data.id)
    setCollection(collection, [...currentArray, newAnekdot])
    return newAnekdot
  }

  const removeAnekdot = async (id: number, targetCollection?: AnekdotCollection) => {
    await apiClient.deleteAnekdot(id);
    const collection = targetCollection || activeCollection.value
    const currentArray = getCollection(collection)

    const newArray = currentArray.filter(anekdot => anekdot.id !== id)
    setCollection(collection, newArray)
  }

  const editAnekdot = async (id: number, newText: string) => {
    const anekdot = await apiClient.updateAnekdot(id, newText);
    const collection = activeCollection.value
    const currentArray = getCollection(collection)

    const updatedArray = currentArray.map(ank =>
      ank.id === id
        ? new Anekdot(anekdot.data.text, anekdot.data.hasBadWords, new Date(anekdot.data.lastModifiedDate), anekdot.data.id)
        : ank
    )

    setCollection(collection, updatedArray)
  }

  const clearAnekdots = (targetCollection?: AnekdotCollection) => {
    const collection = targetCollection || activeCollection.value
    setCollection(collection, [])
  }

  const loadFeed = async () => {
    try {
      const response = await apiClient.getAnekdots()
      feed.value = response.map((item: any) =>
        new Anekdot(
          item.text,
          item.hasBadWords || false,
          new Date(item.lastModifiedDate),
          item.id
        )
      )
    } catch (error) {
      console.error('Ошибка загрузки ленты:', error)
      throw error
    }
  }

  const loadFavourites = async () => {
    try {
      const response = await apiClient.getFavourites()
      favourites.value = response.map((item: any) =>
        new Anekdot(
          item.text,
          item.hasBadWords || false,
          new Date(item.lastModifiedDate),
          item.id
        )
      )
    } catch (error) {
      console.error('Ошибка загрузки избранного:', error)
      throw error
    }
  }

  const addToFavourites = async (anekdotId: number) => {
    try {
      await apiClient.addToFavourites(anekdotId)
      const anekdot = feed.value.find(a => a.id === anekdotId)
      if (anekdot) {
        setCollection(AnekdotCollection.FAVOURITES, [...favourites.value, anekdot])
      }
    } catch (error) {
      console.error('Ошибка добавления в избранное:', error)
      throw error
    }
  }

  const removeFromFavourites = async (anekdotId: number) => {
    try {
      await apiClient.removeFromFavourites(anekdotId)
      favourites.value = favourites.value.filter(a => a.id !== anekdotId)
    } catch (error) {
      console.error('Ошибка удаления из избранного:', error)
      throw error
    }
  }

  const toggleFavourite = async (anekdotId: number) => {
    const isInFavourites = favourites.value.some(a => a.id === anekdotId)

    if (isInFavourites) {
      await removeFromFavourites(anekdotId)
    } else {
      await addToFavourites(anekdotId)
    }
  }

  const isFavourite = (anekdotId: number) => {
    return favourites.value.some(a => a.id === anekdotId)
  }

  // Переключение между коллекциями
  const switchToFeed = () => {
    activeCollection.value = AnekdotCollection.FEED
  }

  const switchToFavourites = () => {
    activeCollection.value = AnekdotCollection.FAVOURITES
  }

  const setActiveCollection = (collection: AnekdotCollection) => {
    activeCollection.value = collection
  }

  return {
    feed,
    favourites,
    activeCollection,
    feedpage,
    favouritespage,

    getActiveCollection,
    getAllAnekdots,
    getAnekdotById,
    getAnekdotsCount,
    getFeedCount,
    getFavouritesCount,

    addAnekdot,
    removeAnekdot,
    editAnekdot,
    clearAnekdots,

    loadMoreData,
    loadFeed,
    loadFavourites,
    addToFavourites,
    removeFromFavourites,
    toggleFavourite,
    isFavourite,

    switchToFeed,
    switchToFavourites,
    setActiveCollection,

    getCollection,
    setCollection
  }
})
