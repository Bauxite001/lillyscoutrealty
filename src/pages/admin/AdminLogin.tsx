import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, ArrowLeft, CheckCircle, X } from 'lucide-react'
import logoImg from '@/imports/WhatsApp_Image_2026-07-12_at_08.30.52-removebg-preview.png'

type Screen = 'login' | 'forgot' | 'forgot-sent'

export default function AdminLogin() {
  const [screen, setScreen] = useState<Screen>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [resetEmail, setResetEmail] = useState('')
  const [remember, setRemember] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    await new Promise(r => setTimeout(r, 900))
    if (email === 'admin@lillys.ng' && password === 'admin123') {
      navigate('/admin/dashboard', { replace: true })
    } else {
      setError(true)
    }
    setLoading(false)
  }

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setScreen('forgot-sent')
  }

  return (
    <div className="min-h-screen flex" style={{ background: '#F8F7F4' }}>
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-12" style={{ background: '#0F3D2E' }}>
        <img
          src="https://images.unsplash.com/photo-1741900024959-c406f5e4eaa1?w=900&h=1200&fit=crop&auto=format"
          alt="Abuja Real Estate"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, rgba(200,162,92,0.6) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10">
          <img src={logoImg} alt="Lillys Scout Realty" className="h-16 w-auto object-contain" />
        </div>
        <div className="relative z-10">
          <div className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#C8A25C' }}>Admin Portal</div>
          <h1 className="text-4xl font-serif font-bold text-white leading-tight mb-4">
            Manage Listings, Bookings & Inquiries
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.55)' }} className="text-sm leading-relaxed">
            The complete backend for Lillys Scout Realty Ltd — Abuja's most trusted property investment company.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            {[
              { n: '24', label: 'Live Listings' },
              { n: '18', label: 'New Inquiries' },
              { n: '7', label: 'Bookings Pending' },
              { n: '₦42M', label: 'Monthly Revenue' },
            ].map(({ n, label }) => (
              <div key={label} className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="text-xl font-bold font-serif" style={{ color: '#C8A25C' }}>{n}</div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative">
        {/* Cancel — go back to website without logging in */}
        <Link
          to="/"
          title="Back to Website"
          className="absolute top-5 right-5 flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25C]"
        >
          <X size={16} />
          <span className="hidden sm:inline">Cancel</span>
        </Link>

        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <img src={logoImg} alt="Lillys Scout Realty" className="h-14 w-auto object-contain" />
          </div>

          {/* LOGIN SCREEN */}
          {screen === 'login' && (
            <>
              <h2 className="text-2xl font-serif font-bold mb-1" style={{ color: '#0F3D2E' }}>Admin Login</h2>
              <p className="text-sm text-gray-500 mb-8">Sign in to manage Lillys Scout Realty listings and inquiries.</p>

              {error && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-xl mb-5 bg-red-50 border border-red-200">
                  <AlertCircle size={16} className="text-red-500 shrink-0" />
                  <p className="text-sm text-red-700">Incorrect email or password. Please try again.</p>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Email Address</label>
                  <input
                    required type="email" value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="admin@lillys.ng"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 bg-white"
                    style={{ '--tw-ring-color': '#0F3D2E' } as React.CSSProperties}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      required type={showPass ? 'text' : 'password'} value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm pr-12 focus:outline-none focus:ring-2 bg-white"
                      style={{ '--tw-ring-color': '#0F3D2E' } as React.CSSProperties}
                    />
                    <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                      {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} className="accent-[#0F3D2E]" />
                    <span className="text-sm text-gray-600">Remember me</span>
                  </label>
                  <button type="button" onClick={() => setScreen('forgot')} className="text-sm font-medium transition-colors hover:underline" style={{ color: '#0F3D2E' }}>
                    Forgot Password?
                  </button>
                </div>
                <button
                  type="submit" disabled={loading}
                  className="w-full py-4 rounded-xl text-white text-sm font-bold transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{ background: '#0F3D2E' }}
                >
                  {loading ? 'Signing In…' : 'Sign In'}
                </button>
              </form>
              <p className="text-xs text-center text-gray-400 mt-6 p-3 rounded-lg bg-gray-50 border border-gray-100">
                Demo credentials: <strong>admin@lillys.ng</strong> / <strong>admin123</strong>
              </p>
            </>
          )}

          {/* FORGOT PASSWORD SCREEN */}
          {screen === 'forgot' && (
            <>
              <button onClick={() => setScreen('login')} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 mb-8 transition-colors">
                <ArrowLeft size={16} /> Back to Login
              </button>
              <h2 className="text-2xl font-serif font-bold mb-1" style={{ color: '#0F3D2E' }}>Reset Your Password</h2>
              <p className="text-sm text-gray-500 mb-8">Enter your admin email and we'll send you a reset link.</p>
              <form onSubmit={handleReset} className="space-y-5">
                <div>
                  <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1.5 block">Email Address</label>
                  <input
                    required type="email" value={resetEmail}
                    onChange={e => setResetEmail(e.target.value)}
                    placeholder="admin@lillys.ng"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm focus:outline-none bg-white"
                  />
                </div>
                <button
                  type="submit" disabled={loading}
                  className="w-full py-4 rounded-xl text-white text-sm font-bold transition-opacity hover:opacity-90 disabled:opacity-60"
                  style={{ background: '#0F3D2E' }}
                >
                  {loading ? 'Sending…' : 'Send Reset Link'}
                </button>
              </form>
            </>
          )}

          {/* RESET SENT SCREEN */}
          {screen === 'forgot-sent' && (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: '#dcfce7' }}>
                <CheckCircle size={32} color="#166534" />
              </div>
              <h2 className="text-2xl font-serif font-bold mb-3" style={{ color: '#0F3D2E' }}>Check Your Inbox</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-8 max-w-sm mx-auto">
                If an account exists with that email, a reset link is on its way. Check your spam folder if it doesn't arrive within a few minutes.
              </p>
              <button onClick={() => { setScreen('login'); setResetEmail('') }} className="text-sm font-semibold transition-colors hover:underline" style={{ color: '#0F3D2E' }}>
                Back to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
