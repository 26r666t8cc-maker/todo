export interface Todo {
  id: number
  text: string
  completed: boolean
  createdAt: number
}

export interface User {
  id: number
  username: string
  email: string
}

export type FilterType = 'all' | 'active' | 'completed'
