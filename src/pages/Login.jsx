
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
  e.preventDefault()

  setMessage('Signing in...')

  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  })

  if (error) {
    setMessage(error.message)
    return
  }

  navigate('/dashboard')
}

  return (
    <main className="login-page">
      <section className="login-visual">
        <Link to="/" className="login-brand">
          <span className="login-brand-icon">H</span>
          <span>Habit Detector</span>
        </Link>

        <div className="login-visual-content">
          <span className="login-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>

          <h1>
            Become the person
            <br />
            you want to be.
          </h1>

          <p>
            Build better routines, stay consistent, and turn
            small daily actions into lasting progress.
          </p>

          <div className="login-visual-card">
            <div className="login-progress-icon">✦</div>
            <div>
              <strong>Progress over perfection.</strong>
              <span>One small win at a time.</span>
            </div>
          </div>
        </div>

        <div className="login-visual-footer">
          Build better habits. Build a better you.
        </div>
      </section>

      <section className="login-form-panel">
        <div className="login-form-container">
          <div className="login-mobile-brand">
            <span className="login-brand-icon">H</span>
            <span>Habit Detector</span>
          </div>

          <span className="login-form-eyebrow">WELCOME BACK</span>
          <h2>Sign in to your account</h2>
          <p className="login-form-description">
            Continue your journey toward better habits.
          </p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="login-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setMessage('')
                }}
                autoComplete="email"
                required
              />
            </div>

            <div className="login-field">
              <div className="login-password-heading">
                <label htmlFor="login-password">Password</label>
                <button
                  type="button"
                  className="login-text-button"
                  onClick={() =>
                    setMessage('Password recovery will be added with authentication.')
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className="login-password-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setMessage('')
                  }}
                  autoComplete="current-password"
                  required
                />

                <button
                  type="button"
                  className="login-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <label className="login-remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>

            <button type="submit" className="login-submit-button">
              Sign in <span>→</span>
            </button>

            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}
          </form>

          <p className="login-signup-prompt">
            Don't have an account? <Link to="/register">Create account</Link>
          </p>

          <div className="login-security-note">
            <span>✧</span>
            Your journey to better habits starts here.
          </div>
        </div>
      </section>
    </main>
  )
}

export default Login
