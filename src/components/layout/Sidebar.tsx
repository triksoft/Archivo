import { NavLink, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  Archive,
  LayoutDashboard,
  LogOut,
  Refrigerator,
  Settings
} from 'lucide-react'
import clsx from 'clsx'
import { supabase } from '../../lib/supabase'
const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/appliances', label: 'Appliances', icon: Refrigerator },
  { to: '/settings', label: 'Settings', icon: Settings },
] as const

type SidebarProps = {
  onNavigate?: () => void
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const navigate = useNavigate()
  const [email, setEmail] = useState('Loading...')

  useEffect(() => {
    loadUser()
  }, [])

  async function loadUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user?.email) {
      setEmail(user.email)
    }
  }
  async function handleLogout() {
    await supabase.auth.signOut()
    navigate('/login')
  }
  return (
    <aside className="flex h-full w-full flex-col border-r border-border bg-sidebar">
      <div className="px-5 pb-5 pt-7">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-[10px] bg-gradient-to-br from-blue-500 to-brand shadow-[0_2px_8px_rgba(0,113,227,0.28)]">
            <Archive className="size-4 text-white" strokeWidth={2.25} />
          </div>
          <span className="text-[17px] font-semibold tracking-tight text-foreground">
            Archivo
          </span>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 px-3">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onNavigate}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-brand-soft text-brand'
                  : 'text-muted hover:bg-neutral-50 hover:text-foreground',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={clsx(
                    'size-[17px] shrink-0',
                    isActive ? 'text-brand' : 'text-muted',
                  )}
                  strokeWidth={1.75}
                />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-border px-3 py-4">

  <div className="mb-3 rounded-[10px] border border-border bg-neutral-50 px-3 py-3">
    <p className="text-xs text-muted">
      Signed in as
    </p>

    <p className="mt-1 truncate text-sm font-medium text-foreground">
      {email}
    </p>
  </div>

  <button
    type="button"
    onClick={handleLogout}
    className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-sm font-medium text-muted transition-all duration-200 hover:bg-neutral-50 hover:text-foreground"
  >
    <LogOut className="size-[17px] shrink-0" strokeWidth={1.75} />
    Logout
  </button>

</div>
    </aside>
  )
}
