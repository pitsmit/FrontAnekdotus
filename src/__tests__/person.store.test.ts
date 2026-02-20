import { describe, it, expect, beforeEach, vi } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { usePersonStore } from '@/stores/person.store'
import { UserRole } from '@/models/UserRole'

describe('person.store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('логинит пользователя', () => {
    const store = usePersonStore()

    store.loginUser('user123', 'token123')

    expect(store.isAuthenticated()).toBe(true)
    expect(store.getRole()).toBe(UserRole.USER)
    expect(store.getName()).toBe('user123')
  })

  it('логинит админа', () => {
    const store = usePersonStore()

    store.loginAdmin('admin123', 'adminToken')

    expect(store.isAuthenticated()).toBe(true)
    expect(store.getRole()).toBe(UserRole.ADMIN)
    expect(store.getName()).toBe('admin123')
    expect(store.isAdmin()).toBe(true)
  })

  it('логаутит пользователя', () => {
    const store = usePersonStore()

    store.loginUser('user123', 'token123')
    store.logout()

    expect(store.isAuthenticated()).toBe(false)
    expect(store.isVisitor()).toBe(true)
  })

  it('проверяет роли правильно', () => {
    const store = usePersonStore()

    store.loginAdmin('admin', 'token')

    expect(store.isAdmin()).toBe(true)
    expect(store.isUser()).toBe(false)
    expect(store.isVisitor()).toBe(false)
  })

  it('сохраняет в localStorage при логине', () => {
    const store = usePersonStore()
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')

    store.loginUser('user123', 'token123')

    expect(setItemSpy).toHaveBeenCalledWith(
      'person',
      expect.stringContaining('"name":"user123"')
    )
  })

  it('очищает localStorage при логауте', () => {
    const store = usePersonStore()
    const removeItemSpy = vi.spyOn(Storage.prototype, 'removeItem')

    store.loginUser('user123', 'token123')
    store.logout()

    expect(removeItemSpy).toHaveBeenCalledWith('person')
  })

  it('обновляет имя пользователя', () => {
    const store = usePersonStore()

    store.loginUser('oldName', 'token123')
    store.updateName('newName')

    expect(store.getName()).toBe('newName')
  })

  it('обновляет токен', () => {
    const store = usePersonStore()

    store.loginUser('user123', 'oldToken')
    store.updateToken('newToken')

    expect(store.getToken()).toBe('newToken')
  })

  it('меняет роль пользователя', () => {
    const store = usePersonStore()

    store.loginUser('user123', 'token123')
    store.updateRole(UserRole.ADMIN)

    expect(store.getRole()).toBe(UserRole.ADMIN)
    expect(store.isAdmin()).toBe(true)
  })

  it('устанавливает админа через setAdmin', () => {
    const store = usePersonStore()

    store.setAdmin('setAdminName', 'setAdminToken')

    expect(store.getName()).toBe('setAdminName')
    expect(store.isAdmin()).toBe(true)
    expect(store.getToken()).toBe('setAdminToken')
  })

  it('устанавливает посетителя через setVisitor', () => {
    const store = usePersonStore()

    store.loginUser('user123', 'token123')
    store.setVisitor()

    expect(store.isVisitor()).toBe(true)
    expect(store.isAuthenticated()).toBe(false)
  })
})
