
import { useState } from 'react'
import './App.css'

function App() {
  const [page, setPage] = useState('home')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const resetForm = () => {
    setName('')
    setEmail('')
    setPassword('')
    setMessage('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    const endpoint =
      page === 'register' ? 'register' : 'login'

    const body =
      page === 'register'
        ? { name, email, password }
        : { email, password }

    try {
      const response = await fetch(
        `http://localhost:3000/api/auth/${endpoint}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(body),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Something went wrong.')
        return
      }

      if (data.token) {
        sessionStorage.setItem('token', data.token)
      }

      setMessage(data.message || 'Success!')

      if (page === 'register') {
        setPage('login')
        setName('')
        setPassword('')
      }
    } catch (error) {
      setMessage('Could not connect to the server. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const openPage = (nextPage) => {
    resetForm()
    setPage(nextPage)
  }

  return (
    <div className="app">
      <header>
        <h1 id="project-name">BookNest - Online Bookstore</h1>
        <p>Your next favorite book is waiting for you.</p>
      </header>

      <main>
        {page === 'home' && (
          <>
            <h2>Welcome to BookNest!</h2>
            <p>
              Discover books, explore your favorite authors,
              and enjoy a simple online shopping experience.
            </p>

            <nav>
              <button onClick={() => openPage('login')}>
                Login
              </button>
              <button onClick={() => openPage('register')}>
                Register
              </button>
            </nav>
          </>
        )}

        {(page === 'login' || page === 'register') && (
          <section>
            <h2>
              {page === 'register'
                ? 'Create Your Account'
                : 'Welcome Back'}
            </h2>

            <form onSubmit={handleSubmit}>
              {page === 'register' && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />

              <button type="submit" disabled={loading}>
                {loading
                  ? 'Please wait...'
                  : page === 'register'
                    ? 'Create Account'
                    : 'Login'}
              </button>
            </form>

            {message && <p role="status">{message}</p>}

            <p>
              {page === 'register'
                ? 'Already have an account?'
                : "Don't have an account?"}
              {' '}
              <button
                type="button"
                onClick={() =>
                  openPage(page === 'register' ? 'login' : 'register')
                }
              >
                {page === 'register' ? 'Login' : 'Register'}
              </button>
            </p>

            <button type="button" onClick={() => openPage('home')}>
              Back to Home
            </button>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
