import { UserRole } from './UserRole'

export class Person {
  constructor(
    public readonly token: string,
    public readonly name: string,
    public readonly role: UserRole
  ) {}

  static createVisitor(): Person {
    return new Person('', '', UserRole.VISITOR)
  }

  static createUser(name: string, token: string): Person {
    return new Person(token, name, UserRole.USER)
  }

  static createAdmin(name: string, token: string): Person {
    return new Person(token, name, UserRole.ADMIN)
  }

  get isAuthenticated(): boolean {
    return this.role === UserRole.USER || this.role === UserRole.ADMIN
  }

  get isAdmin(): boolean {
    return this.role === UserRole.ADMIN
  }

  get isUser(): boolean {
    return this.role === UserRole.USER
  }

  get isVisitor(): boolean {
    return this.role === UserRole.VISITOR
  }

  withToken(newToken: string): Person {
    return new Person(newToken, this.name, this.role)
  }

  withName(newName: string): Person {
    return new Person(this.token, newName, this.role)
  }

  withRole(newRole: UserRole): Person {
    return new Person(this.token, this.name, newRole)
  }

  logout(): Person {
    return Person.createVisitor()
  }
}
