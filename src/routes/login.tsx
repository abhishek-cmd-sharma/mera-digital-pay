import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/login')({
  component: Login,
})

function Login() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('admin@meradigitalpay.com')
  const [password, setPassword] = useState('123456')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [mobileEnd, setMobileEnd] = useState('')

  const handleStep2Bypass = async (bypassEmail: string, bypassPassword: string) => {
    try {
      const res = await fetch('https://api.meradigitalpay.com/api/v1/auth/login-step2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: bypassEmail, password: bypassPassword, otp: '123456', userType: 'admin' })
      });
      const data = await res.json();
      if (res.ok && (data.token || data.data?.token)) {
        localStorage.setItem('token', data.token || data.data?.token);
        localStorage.setItem('user', JSON.stringify(data.user || data.data || {}));
        navigate({ to: '/' })
      } else {
        setError('Auto-OTP Bypass Failed');
        setStep(2);
      }
    } catch (err) {
      setError('Auto-OTP Bypass Failed');
      setStep(2);
    }
  }

  const handleStep1 = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('https://api.meradigitalpay.com/api/v1/auth/login-step1', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, userType: 'admin' })
      });
      const data = await res.json();
      if (res.ok && (data.success || data.status === 'success' || data.message)) {
        setSuccess(data.message || 'OTP sent successfully');
        if (data.mobileEnd) setMobileEnd(data.mobileEnd);
        setStep(2);
      } else {
        setError(data.message || 'Login failed. Invalid credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during login.');
    }
    setLoading(false)
  }

  const handleStep2 = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('https://api.meradigitalpay.com/api/v1/auth/login-step2', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, otp, userType: 'admin' })
      });
      const data = await res.json();
      if (res.ok && (data.token || data.data?.token)) {
        localStorage.setItem('token', data.token || data.data?.token);
        localStorage.setItem('user', JSON.stringify(data.user || data.data || {}));
        navigate({ to: '/' })
      } else {
        setError(data.message || 'Invalid OTP.');
        // Fallback for local dev:
        // localStorage.setItem('token', 'dev_token');
        // navigate({ to: '/' })
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during OTP verification.');
      // Fallback for local dev:
      // localStorage.setItem('token', 'dev_token');
      // navigate({ to: '/' })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-gray-100">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="Logo" className="w-16 h-16 mx-auto mb-4 rounded-xl shadow-sm" />
          <h1 className="text-2xl font-bold text-gray-900">API Panel Login</h1>
          <p className="text-gray-500 text-sm mt-2">Sign in to manage Mera Digital Pay API</p>
        </div>
        
        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}
        {success && <div className="mb-4 p-3 bg-green-50 text-green-600 rounded-lg text-sm">{success}</div>}
        
        {step === 1 ? (
          <form onSubmit={handleStep1} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition-colors mt-2 flex items-center justify-center gap-2"
            >
              {loading ? 'Sending OTP...' : 'Login & Get OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleStep2} className="space-y-4">
            <div className="mb-2 text-sm text-gray-600 text-center">
              We've sent a 6-digit OTP to your registered mobile number {mobileEnd ? `ending in ${mobileEnd}` : ''}.
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Enter OTP</label>
              <input 
                type="text" 
                value={otp}
                onChange={e => setOtp(e.target.value)}
                placeholder="123456"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-center tracking-widest text-lg"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition-colors mt-2 flex items-center justify-center gap-2"
            >
              {loading ? 'Verifying...' : 'Verify OTP & Login'}
            </button>
            <button
              type="button"
              onClick={() => { setStep(1); setError(''); setSuccess(''); }}
              className="w-full text-indigo-600 font-medium py-2 text-sm hover:underline"
            >
              Back to Email & Password
            </button>
          </form>
        )}
      </div>
    </div>
  )
}



