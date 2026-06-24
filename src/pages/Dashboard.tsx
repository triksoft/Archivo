import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardPage } from '../components/layout/DashboardPage'
import { supabase } from '../lib/supabase'


type Stats = {
  total: number
  underWarranty: number
  expiringSoon: number
  expired: number
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    underWarranty: 0,
    expiringSoon: 0,
    expired: 0
  })

  const [loading, setLoading] = useState(true)
  const [upcomingWarranties, setUpcomingWarranties] = useState<any[]>([])
  function getHealthScore() {
    if (stats.total === 0) return 0
  
    let score = 100
  
    score -= stats.expired * 20
    score -= stats.expiringSoon * 10
  
    return Math.max(score, 0)
  }
  
  const healthScore = getHealthScore()
  const navigate = useNavigate()
  function getGreeting() {
    const hour = new Date().getHours()
  
    if (hour < 12) {
      return 'Good Morning'
    }
  
    if (hour < 18) {
      return 'Good Afternoon'
    }
  
    return 'Good Evening'
  }

  useEffect(() => {
    loadStats()
  }, [])

  async function loadStats() {
    setLoading(true)

    const {
      data: { user },
    } = await supabase.auth.getUser()
    
    if (!user) {
      setLoading(false)
      return
    }
    
    const { data, error } = await supabase
      .from('appliances')
      .select('*')
      .eq('user_id', user.id)
    
    if (error || !data) {
      setLoading(false)
      return
    }

    const today = new Date()

    let underWarranty = 0
    let expiringSoon = 0
    let expired = 0

    data.forEach((appliance) => {
      if (!appliance.warranty_expiry) return

      const expiry = new Date(appliance.warranty_expiry)

      const diffDays =
        (expiry.getTime() - today.getTime()) /
        (1000 * 60 * 60 * 24)

      if (diffDays < 0) {
        expired++
      } else {
        underWarranty++

        if (diffDays <= 30) {
          expiringSoon++
        }
      }
    })

    const expiringItems = data
  .filter((item) => item.warranty_expiry)
  .map((item) => {
    const expiry = new Date(item.warranty_expiry)

    const diffDays = Math.ceil(
      (expiry.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)
    )

    return {
      ...item,
      diffDays
    }
  })
  .filter(
    (item) =>
      item.diffDays >= 0 &&
      item.diffDays <= 30
  )
  .sort(
    (a, b) => a.diffDays - b.diffDays
  )

setUpcomingWarranties(expiringItems)

    setStats({
      total: data.length,
      underWarranty,
      expiringSoon,
      expired
    })

    setLoading(false)
  }

  return (
    <DashboardPage
  title="Dashboard"
  description="Your household assets at a glance"
>
      <div className="space-y-8">

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">

{/* LEFT COLUMN */}

<div className="space-y-6">

  {/* Greeting */}

  <div>
  <h1 className="text-5xl font-bold tracking-tight">
  {getGreeting()} 👋
</h1>

    <p className="mt-2 text-slate-500">
      Here's the current status of your home.
    </p>
  </div>

  {/* Status Card */}

{stats.total === 0 ? (
  <div
    className="
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-8
    "
  >
    <h2 className="text-3xl font-semibold">
      Welcome to Archivo
    </h2>

    <p className="mt-3 max-w-xl text-slate-500">
      Start building your home's digital memory.
      Store appliances, warranties, manuals,
      invoices, and maintenance history in one place.
    </p>

    <button
      onClick={() => navigate('/appliances?add=true')}
      className="
        mt-6
        rounded-xl
        bg-blue-600
        px-5
        py-3
        text-white
        transition
        hover:bg-blue-700
      "
    >
      Add Your First Appliance
    </button>
    <div className="mt-8 border-t border-slate-100 pt-6">

  <h3 className="mb-4 font-medium">
    What you can do with Archivo
  </h3>

  <div className="space-y-2 text-sm text-slate-600">
    <p>✓ Track appliance warranties</p>
    <p>✓ Store manuals and invoices</p>
    <p>✓ Keep maintenance records</p>
    <p>✓ Organize your home assets</p>
  </div>

</div>
  </div>
) : (
  <div
    onClick={() =>
      navigate('/appliances?attention=true')
    }
    className="
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-8
      cursor-pointer
      transition
      hover:shadow-md
      hover:-translate-y-0.5
    "
  >
    {stats.expiringSoon === 0 &&
    stats.expired === 0 ? (
      <>
        <h2 className="text-3xl font-semibold">
          You're all sorted!
        </h2>

        <p className="mt-3 text-slate-500">
          All your appliances are under warranty.
          No actions required right now.
        </p>
      </>
    ) : (
      <>
        <h2 className="text-3xl font-semibold">
          Action required
        </h2>

        <p className="mt-3 text-slate-500">
          {stats.expiringSoon + stats.expired}
          {' '}
          appliance records need attention.
        </p>

        <p className="mt-4 text-sm font-medium text-blue-600">
          View appliances →
        </p>
      </>
    )}
  </div>
)}

{stats.total > 0 && (
  <div>
    <h2 className="mb-4 text-xl font-semibold">
      Quick Actions
    </h2>

    <div className="grid gap-4 md:grid-cols-2">

      <QuickActionCard
        title="Add Appliance"
        description="Add a new appliance"
        onClick={() => navigate('/appliances?add=true')}
      />

      <QuickActionCard
        title="Note Maintenance"
        description="Record service history"
        onClick={() => navigate('/appliances')}
      />

      <QuickActionCard
        title="Edit Warranty"
        description="Update warranty details"
        onClick={() => navigate('/appliances')}
      />

      <QuickActionCard
        title="Upload Document"
        description="Store bills and manuals"
        onClick={() => navigate('/appliances')}
      />

    </div>
  </div>
)}
</div>

{/* RIGHT COLUMN */}

<div className="space-y-6">

  {/* Asset Health Score */}

  <div className="rounded-3xl border border-slate-200 bg-white p-6">

    <h3 className="mb-6 text-lg font-semibold">
      Asset Health Score
    </h3>

    <div className="mb-6 text-center">
      <div className="text-5xl font-bold">
        {healthScore}
      </div>

      <div className="mt-1 text-sm text-slate-500">
        Health Score
      </div>
    </div>

    <div className="mb-4 h-3 overflow-hidden rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-green-500 transition-all"
        style={{
          width: `${healthScore}%`
        }}
      />
    </div>

    <p className="mb-4 text-center text-sm font-medium text-green-600">
      {healthScore >= 90
        ? 'Excellent'
        : healthScore >= 70
        ? 'Good'
        : 'Needs Attention'}
    </p>

    <div className="space-y-2 text-sm text-slate-600">
      <p>✓ {stats.underWarranty} protected assets</p>
      <p>⚠ {stats.expiringSoon} expiring soon</p>
      <p>✕ {stats.expired} expired warranties</p>
    </div>

  </div>

  {/* Home Overview */}

  <div className="rounded-3xl border border-slate-200 bg-white p-6">

    <h3 className="mb-4 text-lg font-semibold">
      Home Overview
    </h3>

    <div className="grid grid-cols-2 gap-4">

      <MiniStat value={stats.total} label="Assets" />
      <MiniStat value={stats.underWarranty} label="Protected" />
      <MiniStat value={stats.expiringSoon} label="Expiring" />
      <MiniStat value={stats.expired} label="Expired" />

    </div>

  </div>

  </div> {/* RIGHT COLUMN */}
  </div> {/* GRID */}
{loading && (
          <div className="text-sm text-slate-500">
            Loading dashboard...
          </div>
        )}
      </div>
    </DashboardPage>
  )
}

function QuickActionCard({
  title,
  description,
  onClick
}: {
  title: string
  description: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-6
        text-left
        transition
        hover:shadow-md
      "
    >
      <h3 className="font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {description}
      </p>
    </button>
  )
}

function MiniStat({
  value,
  label
}: {
  value: number
  label: string
}) {
  return (
    <div className="rounded-2xl bg-slate-50 p-4">
      <div className="text-2xl font-bold">
        {value}
      </div>

      <div className="text-sm text-slate-500">
        {label}
      </div>
    </div>
  )
}