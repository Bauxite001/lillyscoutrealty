import { useState } from 'react'
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom'
import {
  LayoutDashboard, List, MessageSquare, Calendar, CreditCard,
  Settings, LogOut, Menu, X, LogIn,
} from 'lucide-react'
import logoImg from '@/imports/WhatsApp_Image_2026-07-12_at_08.30.52-removebg-preview.png'

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/listings', label: 'Listings', icon: List },
  { to: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  { to: '/admin/bookings', label: 'Bookings', icon: Calendar },
  { to: '/admin/transactions', label: 'Transactions', icon: CreditCard },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

const PAGE_TITLES: Record<string, string> = {
  '/admin/dashboard': 'Dashboard',
  '/admin/listings': 'Manage Listings',
  '/admin/inquiries': 'Inquiries',
  '/admin/bookings': 'Inspection Bookings',
  '/admin/transactions': 'Transactions',
  '/admin/settings': 'Settings',
}

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'Admin'

  return (
    <div className="flex min-h-screen" style={{ background: '#F8F7F4' }}>

      {/* ── Left Sidebar ── */}
      <aside
        className="hidden lg:flex flex-col sticky top-0 h-screen shrink-0 z-30"
        style={{
          width: collapsed ? '72px' : '240px',
          transition: 'width 0.22s ease',
          background: '#0F3D2E',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center border-b border-white/10 shrink-0"
          style={{ height: '68px', padding: collapsed ? '0 16px' : '0 20px' }}
        >
          {collapsed ? (
            <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: '#C8A25C' }}>
              <span className="text-xs font-bold text-white">L</span>
            </div>
          ) : (
            <img src={logoImg} alt="Lillys Scout Realty" className="h-9 w-auto object-contain" />
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
            const active = location.pathname === to
            return (
              <Link
                key={to} to={to}
                title={collapsed ? label : undefined}
                className={`group relative flex items-center gap-3 rounded-xl text-sm font-medium transition-all ${
                  collapsed ? 'justify-center px-0 py-3' : 'px-4 py-3'
                } ${active ? 'text-[#0F3D2E]' : 'text-white/70 hover:text-white hover:bg-white/8'}`}
                style={active ? { background: '#C8A25C' } : {}}
              >
                <Icon size={18} className="shrink-0" />
                {!collapsed && <span>{label}</span>}
                {/* Tooltip when collapsed */}
                {collapsed && (
                  <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                    {label}
                  </div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Log Out */}
        <div className="p-3 border-t border-white/10 shrink-0">
          <button
            onClick={() => navigate('/admin/login')}
            title={collapsed ? 'Log Out' : undefined}
            className={`group relative flex items-center gap-3 w-full rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/8 transition-all ${
              collapsed ? 'justify-center px-0 py-3' : 'px-4 py-3'
            }`}
          >
            <LogOut size={18} className="shrink-0" />
            {!collapsed && <span>Log Out</span>}
            {collapsed && (
              <div className="absolute left-full ml-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                Log Out
              </div>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-60 flex flex-col" style={{ background: '#0F3D2E' }}>
            <div className="flex items-center justify-between px-5 border-b border-white/10" style={{ height: '68px' }}>
              <img src={logoImg} alt="Lillys Scout Realty" className="h-9 w-auto object-contain" />
              <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white">
                <X size={20} />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
              {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
                const active = location.pathname === to
                return (
                  <Link
                    key={to} to={to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? 'text-[#0F3D2E]' : 'text-white/70 hover:text-white hover:bg-white/8'}`}
                    style={active ? { background: '#C8A25C' } : {}}
                  >
                    <Icon size={18} className="shrink-0" /> {label}
                  </Link>
                )
              })}
            </nav>
            <div className="p-3 border-t border-white/10">
              <button
                onClick={() => { setMobileOpen(false); navigate('/admin/login') }}
                className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-sm font-medium text-white/60 hover:text-white hover:bg-white/8 transition-all"
              >
                <LogOut size={18} /> Log Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* ── Right column: top header + content ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top Header — sticky, always visible */}
        <header
          className="sticky top-0 z-20 bg-white border-b border-gray-100 flex items-center justify-between px-5 sm:px-7 shrink-0"
          style={{ height: '68px', boxShadow: '0 1px 0 rgba(15,61,46,0.06)' }}
        >
          {/* Left: mobile hamburger + sidebar toggle + page title */}
          <div className="flex items-center gap-3">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
            >
              <Menu size={21} />
            </button>
            {/* Desktop collapse toggle */}
            <button
              onClick={() => setCollapsed(c => !c)}
              className="hidden lg:flex p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
              title="Toggle sidebar"
            >
              <Menu size={18} />
            </button>
            <h1 className="text-base sm:text-lg font-semibold" style={{ color: '#1E1E1E' }}>{pageTitle}</h1>
          </div>

          {/* Right: admin info + Exit to Website */}
          <div className="flex items-center gap-3">
            {/* Admin avatar */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: '#0F3D2E' }}>A</div>
              <span className="text-sm text-gray-600 hidden md:block">Admin</span>
            </div>
            <div className="w-px h-5 bg-gray-200 hidden sm:block" />

            {/* Exit to Website — always visible, never logs out */}
            <Link
              to="/"
              title="Back to Website"
              className="group relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A25C]"
              style={{
                background: 'rgba(15,61,46,0.07)',
                color: '#0F3D2E',
                border: '1px solid rgba(15,61,46,0.14)',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(15,61,46,0.13)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(15,61,46,0.07)')}
            >
              <LogIn size={16} className="shrink-0 rotate-180" />
              <span className="hidden sm:inline whitespace-nowrap">Exit to Website</span>
              {/* Mobile tooltip */}
              <div className="sm:hidden absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                Back to Website
              </div>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-5 sm:p-7 lg:p-8 overflow-x-auto">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
