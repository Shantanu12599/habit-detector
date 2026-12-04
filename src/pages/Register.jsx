import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [message, setMessage] = useState('')
  const [emailError, setEmailError] = useState('')
  const [loading, setLoading] = useState(false)

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (loading) return

    setEmailError('')
    setMessage('')

    if (!name.trim()) {
      setMessage('Please enter your full name.')
      return
    }

    if (!isValidEmail(email)) {
      setEmailError('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters long.')
      return
    }

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }

    setLoading(true)
    setMessage('Creating your account...')

    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      })

      if (error) {
        setMessage(error.message)
        return
      }

      if (data.session) {
        setMessage('Account created successfully! You can now open your dashboard.')
      } else {
        setMessage(
          'Please check your email to confirm your account, then log in.'
        )
      }
    } catch {
      setMessage('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="login-page register-page">
      <section className="login-visual">
        <Link to="/" className="login-brand">
          <span className="login-brand-icon">H</span>
          <span>Habit Detector</span>
        </Link>

        <div className="login-visual-content">
          <span className="login-eyebrow">
            A BETTER ROUTINE STARTS TODAY
          </span>

          <h1>
            Your goals.
            <br />
            Your habits.
            <br />
            Your progress.
          </h1>

          <p>
            Create your personal workspace and start turning
            your everyday intentions into consistent action.
          </p>

          <div className="login-visual-card">
            <div className="login-progress-icon">✦</div>
            <div>
              <strong>Make consistency your superpower.</strong>
              <span>Every day is another opportunity.</span>
            </div>
          </div>
        </div>

        <div className="login-visual-footer">
          Start small. Stay consistent. Grow every day.
        </div>
      </section>

      <section className="login-form-panel register-form-panel">
        <div className="login-form-container register-form-container">
          <div className="login-mobile-brand">
            <span className="login-brand-icon">H</span>
            <span>Habit Detector</span>
          </div>

          <span className="login-form-eyebrow">
            GET STARTED FOR FREE
          </span>

          <h2>Create your account</h2>

          <p className="login-form-description">
            Set up your account and begin your habit-building journey.
          </p>

          <form
            className="login-form register-form"
            onSubmit={handleSubmit}
          >
            <div className="login-field">
              <label htmlFor="register-name">Full name</label>

              <input
                id="register-name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  setMessage('')
                }}
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                required
                maxLength={80}
              />
            </div>

            <div className="login-field">
              <label htmlFor="register-email">
                Email address
              </label>

              <input
                id="register-email"
                name="email"
                type="email"
                inputMode="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setEmailError('')
                  setMessage('')
                }}
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                enterKeyHint="next"
                required
              />

              {emailError && (
                <p className="field-error" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            <div className="login-field">
              <label htmlFor="register-password">
                Password
              </label>

              <div className="login-password-wrapper">
                <input
                  id="register-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setMessage('')
                  }}
                  autoComplete="new-password"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="login-show-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <div className="login-field">
              <label htmlFor="register-confirm-password">
                Confirm password
              </label>

              <div className="login-password-wrapper">
                <input
                  id="register-confirm-password"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Enter your password again"
                  value={confirmPassword}
                  onChange={(event) => {
                    setConfirmPassword(event.target.value)
                    setMessage('')
                  }}
                  autoComplete="new-password"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="done"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="login-show-password"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  aria-label={
                    showConfirmPassword
                      ? 'Hide confirmation'
                      : 'Show confirmation'
                  }
                >
                  {showConfirmPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="login-submit-button"
              disabled={loading}
            >
              {loading ? 'Creating account...' : 'Create account'}
              {!loading && <span>→</span>}
            </button>

            {message && (
              <p className="login-message" role="status">
                {message}
              </p>
            )}
          </form>

          <p className="login-signup-prompt">
            Already have an account? <Link to="/login">Sign in</Link>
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

export default Register