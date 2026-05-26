const BASE = '/api'

export interface ApiTodo {
  id: number
  text: string
  completed: boolean
  created_at: string
  updated_at: string
  user_id: number
}

export interface ApiUser {
  id: number
  username: string
  email: string
  is_active: boolean
  created_at: string
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token')
  const isForm = options.body instanceof URLSearchParams

  const headers: HeadersInit = {
    ...(isForm ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers ?? {}),
  }

  const res = await fetch(`${BASE}${path}`, { ...options, headers })

  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Request failed' }))
    if (Array.isArray(err.detail)) {
      throw new Error(err.detail.map((d: { msg: string }) => d.msg).join(', '))
    }
    throw new Error(typeof err.detail === 'string' ? err.detail : 'Request failed')
  }

  if (res.status === 204) return undefined as T
  return res.json() as Promise<T>
}

export const api = {
  auth: {
    register: (email: string, username: string, password: string) =>
      request<ApiUser>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, username, password }),
      }),
    login: (username: string, password: string) =>
      request<{ access_token: string; token_type: string }>('/auth/login', {
        method: 'POST',
        body: new URLSearchParams({ username, password }),
      }),
    me: () => request<ApiUser>('/auth/me'),
  },
  todos: {
    list: () => request<ApiTodo[]>('/todos'),
    create: (text: string) =>
      request<ApiTodo>('/todos', { method: 'POST', body: JSON.stringify({ text }) }),
    update: (id: number, data: { text?: string; completed?: boolean }) =>
      request<ApiTodo>(`/todos/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: number) => request<void>(`/todos/${id}`, { method: 'DELETE' }),
    toggle: (id: number) => request<ApiTodo>(`/todos/${id}/toggle`, { method: 'PATCH' }),
  },
}
