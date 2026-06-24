import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Sidebar } from './Sidebar'

export function DashboardLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        className={[
          'fixed inset-y-0 left-0 z-50 w-56 transform transition-transform duration-300 ease-out lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        <Sidebar onNavigate={() => setMobileOpen(false)} />
      </div>

      <div className="lg:pl-56">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-border/60 bg-surface/80 px-4 py-4 backdrop-blur-xl lg:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            className="flex size-10 items-center justify-center rounded-xl bg-white text-foreground shadow-sm transition-colors hover:bg-neutral-100"
            onClick={() => setMobileOpen(true)}
          >
            {mobileOpen ? (
              <X className="size-5" strokeWidth={1.75} />
            ) : (
              <Menu className="size-5" strokeWidth={1.75} />
            )}
          </button>
          <span className="text-base font-semibold tracking-tight text-foreground">
            Archivo
          </span>
        </header>

        <main className="min-h-screen p-6 lg:p-10">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
