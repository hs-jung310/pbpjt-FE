import { useCallback, useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'
const TOKEN_STORAGE_KEY = 'blog_access_token'

export function useAuth() {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_STORAGE_KEY))
  const [user, setUser] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchMe = useCallback(async (authToken) => {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${authToken}` },
    })
    if (!res.ok) {
      throw new Error('세션이 만료되었거나 유효하지 않습니다.')
    }
    return res.json()
  }, [])

  // 새로고침 시: localStorage에 남아있는 토큰으로 세션이 여전히 유효한지 BE에 재확인
  useEffect(() => {
    if (!token) return
    fetchMe(token)
      .then(setUser)
      .catch(() => {
        localStorage.removeItem(TOKEN_STORAGE_KEY)
        setToken(null)
        setUser(null)
      })
  }, [token, fetchMe])

  const login = useCallback(
    async (username, password) => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`${API_BASE_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        })
        const data = await res.json()
        if (!res.ok) {
          throw new Error(data.detail ?? '로그인에 실패했습니다.')
        }
        localStorage.setItem(TOKEN_STORAGE_KEY, data.access_token)
        setToken(data.access_token)
        setUser(await fetchMe(data.access_token))
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    },
    [fetchMe],
  )

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    setToken(null)
    setUser(null)
  }, [])

  return { token, user, error, loading, login, logout }
}
