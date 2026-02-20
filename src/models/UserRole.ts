export enum UserRole {
  USER = 0,
  ADMIN = 1,
  VISITOR = 2
}

export const getUserRoleName = (role: UserRole): string => {
  switch (role) {
    case UserRole.USER: return 'Пользователь'
    case UserRole.ADMIN: return 'Администратор'
    case UserRole.VISITOR: return 'Гость'
    default: return 'Неизвестно'
  }
}

export const isAuthenticated = (role: UserRole): boolean => {
  return role === UserRole.USER || role === UserRole.ADMIN
}

export const isAdmin = (role: UserRole): boolean => {
  return role === UserRole.ADMIN
}
