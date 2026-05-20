import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Btn } from '../shared'

export default function LoginPage() {
  const [mode, setMode] = useState('login') // 'login' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setInfo('')
    setLoading(true)

    const { error } =
      mode === 'login'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password })

    setLoading(false)

    if (error) {
      setError(error.message)
    } else if (mode === 'signup') {
      setInfo('Check your email to confirm your account, then log in.')
      setMode('login')
    }
  }

  const inputStyle = {
    width: '100%', padding: '10px 12px', fontSize: 14,
    background: 'var(--t-card2)', border: '1px solid var(--t-border)',
    borderRadius: 8, color: 'var(--t-text)', outline: 'none',
    boxSizing: 'border-box',
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--t-bg)', padding: '1rem',
    }}>
      <div style={{
        width: '100%', maxWidth: 360,
        background: 'var(--t-card)', border: '1px solid var(--t-border)',
        borderRadius: 16, padding: '2rem 1.5rem',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🏋️</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--t-text)' }}>EJ's Tracker</div>
          <div style={{ fontSize: 13, color: 'var(--t-muted)', marginTop: 4 }}>
            {mode === 'login' ? 'Sign in to sync your workouts' : 'Create an account'}
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <input
            type="email" required placeholder="Email"
            value={email} onChange={e => setEmail(e.target.value)}
            style={inputStyle}
          />
          <input
            type="password" required placeholder="Password" minLength={6}
            value={password} onChange={e => setPassword(e.target.value)}
            style={inputStyle}
          />

          {error && (
            <div style={{ fontSize: 13, color: '#E24B4A', background: 'rgba(226,75,74,.1)', borderRadius: 8, padding: '8px 10px' }}>
              {error}
            </div>
          )}
          {info && (
            <div style={{ fontSize: 13, color: 'var(--t-green)', background: 'rgba(29,158,117,.1)', borderRadius: 8, padding: '8px 10px' }}>
              {info}
            </div>
          )}

          <Btn variant="primary" type="submit" disabled={loading} style={{ width: '100%', padding: 11, marginTop: 4 }}>
            {loading ? '…' : mode === 'login' ? 'Sign in' : 'Create account'}
          </Btn>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1rem' }}>
          <button
            onClick={() => { setMode(m => m === 'login' ? 'signup' : 'login'); setError(''); setInfo('') }}
            style={{ fontSize: 13, color: 'var(--t-muted)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
          >
            {mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
          </button>
        </div>
      </div>
    </div>
  )
}
