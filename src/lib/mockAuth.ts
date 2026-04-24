import { users, type Role } from './data'

export interface AuthUser {
  username: string
  role: Role
  displayName: string
  email: string
}

export const authenticate = (username: string, password: string, expectedRole?: Role): AuthUser | null => {
  const user = users.find(u => u.username === username && u.password === password)
  if (!user) return null
  if (expectedRole && user.role !== expectedRole) return null
  return { username: user.username, role: user.role, displayName: user.displayName, email: user.email }
}
