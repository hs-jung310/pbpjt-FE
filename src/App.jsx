import { useEffect, useState } from 'react'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000'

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
    </div>
  )
}

export default App