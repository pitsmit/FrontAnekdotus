import {defineStore} from 'pinia'
import {Person} from '@/models/Person'
import {UserRole} from '@/models/UserRole'
import {ref} from 'vue'
import {AnekdotCollection, useAnekdotsStore} from "@/stores/anekdots.store"

export const usePersonStore = defineStore('person', () => {
  const person = ref<Person>(Person.createVisitor())

  const getPerson = () => person.value
  const getToken = () => person.value.token
  const getName = () => person.value.name
  const getRole = () => person.value.role
  const isAuthenticated = () => person.value.isAuthenticated
  const isAdmin = () => person.value.isAdmin
  const isUser = () => person.value.isUser
  const isVisitor = () => person.value.isVisitor

  const setVisitor = () => {
    person.value = Person.createVisitor()
  }

  const setUser = (name: string, token: string) => {
    person.value = Person.createUser(name, token)
    const anekdotStore = useAnekdotsStore()
    anekdotStore.loadFavourites();
    saveToLocalStorage()
  }

  const setAdmin = (name: string, token: string) => {
    person.value = Person.createAdmin(name, token)
    saveToLocalStorage()
  }

  const updateToken = (newToken: string) => {
    person.value = person.value.withToken(newToken)
    saveToLocalStorage()
  }

  const updateName = (newName: string) => {
    person.value = person.value.withName(newName)
    saveToLocalStorage()
  }

  const updateRole = (newRole: UserRole) => {
    person.value = person.value.withRole(newRole)
    saveToLocalStorage()
  }

  const loginUser = (name: string, token: string) => {
    person.value = Person.createUser(name, token)
    saveToLocalStorage()
  }

  const loginAdmin = (name: string, token: string) => {
    person.value = Person.createAdmin(name, token)
    saveToLocalStorage()
  }

  const logout = () => {
    person.value = person.value.logout()
    clearLocalStorage()
    const anekdotStore = useAnekdotsStore()
    anekdotStore.clearAnekdots(AnekdotCollection.FAVOURITES);
    anekdotStore.clearAnekdots(AnekdotCollection.FEED);
    anekdotStore.activeCollection = AnekdotCollection.FEED;
    anekdotStore.feedpage = 1;
    anekdotStore.favouritespage = 1;
    anekdotStore.loadFeed();
  }

  const saveToLocalStorage = () => {
    try {
      const data = {
        token: person.value.token,
        name: person.value.name,
        role: person.value.role,
        timestamp: Date.now()
      }
      localStorage.setItem('person', JSON.stringify(data))
    } catch (error) {
      console.error('Ошибка сохранения в localStorage:', error)
    }
  }

  const loadFromLocalStorage = () => {
    try {
      const data = localStorage.getItem('person')
      if (data) {
        const parsed = JSON.parse(data)
        const { token, name, role } = parsed

        const isExpired = parsed.timestamp && (Date.now() - parsed.timestamp) > 7 * 24 * 60 * 60 * 1000

        if (isExpired) {
          person.value = Person.createVisitor()
          clearLocalStorage()
        } else {
          switch (role) {
            case UserRole.USER:
              person.value = Person.createUser(name, token)
              break
            case UserRole.ADMIN:
              person.value = Person.createAdmin(name, token)
              break
            default:
              person.value = Person.createVisitor()
          }
        }
      }
    } catch (error) {
      console.error('Ошибка загрузки из localStorage:', error)
      person.value = Person.createVisitor()
    }
  }

  const clearLocalStorage = () => {
    localStorage.removeItem('person')
  }

  // Инициализация
  loadFromLocalStorage()

  return {
    person,

    getPerson,
    getToken,
    getName,
    getRole,
    isAuthenticated,
    isAdmin,
    isUser,
    isVisitor,

    setVisitor,
    setUser,
    setAdmin,
    updateToken,
    updateName,
    updateRole,
    loginUser,
    loginAdmin,
    logout,

    loadFromLocalStorage,
    clearLocalStorage
  }
})
