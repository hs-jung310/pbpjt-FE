import { useEffect, useState } from 'react'
import { useAuth } from './hooks/useAuth'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

// 로그인 기능(토큰 저장 / 새로고침 시 세션 유지 / 에러 전달)이 실제로 동작하는지만 확인하는 임시 폼.
// 정식 로그인 UI는 Figma 디자인이 나오면 이걸 대체한다.
function LoginTestForm() {
  const { user, error, loading, login, logout, token } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    login(username, password)
  }

  if (user) {
    return (
      <section>
        <h2>로그인 테스트</h2>
        <p>
          로그인됨: {user.username} ({user.email})
        </p>
        <p style={{ fontSize: '0.75rem', wordBreak: 'break-all', opacity: 0.7 }}>token: {token}</p>
        <button onClick={logout}>로그아웃</button>
      </section>
    )
  }

  return (
    <section>
      <h2>로그인 테스트</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            아이디{' '}
            <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" />
          </label>
        </div>
        <div>
          <label>
            비밀번호{' '}
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </label>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? '로그인 중...' : '로그인'}
        </button>
      </form>
      {error && <p style={{ color: 'crimson' }}>{error}</p>}
    </section>
  )
}

function App() {
  const [message, setMessage] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch(`${API_BASE_URL}/`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`요청 실패: ${res.status}`)
        }
        return res.json()
      })
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div>
      <h1>나만의 블로그 프론트엔드 🚀</h1>
      {error && <p>백엔드 연결 실패: {error}</p>}
      {!error && !message && <p>불러오는 중...</p>}
      {message && <p>BE 응답: {message}</p>}
      <LoginTestForm />
    </div>
  )
}

export default App