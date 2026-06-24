import { useEffect, useState } from 'react'
import {
  useNavigate,
  useSearchParams
} from 'react-router-dom'
import { DashboardPage } from '../components/layout/DashboardPage'
import { Button } from '../components/ui/Button'
import { supabase } from '../lib/supabase'

type Appliance = {
  id: string
  name: string
  brand: string | null
  model: string | null
  category: string | null
  purchase_date: string | null
  warranty_expiry: string | null
}

export function Appliances() {
  const [appliances, setAppliances] = useState<Appliance[]>([])
  const [showModal, setShowModal] = useState(false)

  const navigate = useNavigate()
  const [searchParams] =
  useSearchParams()

  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [category, setCategory] = useState('')
  const [purchaseDate, setPurchaseDate] = useState('')
  const [warrantyYears, setWarrantyYears] = useState('1')
  const [searchTerm, setSearchTerm] =
    useState('')

  const [categoryFilter, setCategoryFilter] =
    useState('all')

  const [statusFilter, setStatusFilter] =
    useState('all')


  async function fetchAppliances() {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    
    if (!user) return
    
    const { data, error } = await supabase
      .from('appliances')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (!error && data) {
      setAppliances(data)
    }
  }

  async function addAppliance() {
    if (!name.trim()) return
  
    if (!purchaseDate) return
  
    const {
      data: { user },
    } = await supabase.auth.getUser()
  
    if (!user) {
      alert('Please login again')
      return
    }
  
    const expiryDate = new Date(purchaseDate)
  
    const years = Number(warrantyYears)
  
    expiryDate.setMonth(
      expiryDate.getMonth() + years * 12
    )
  
    const warrantyExpiry =
      expiryDate.toISOString().split('T')[0]
  
    const { error } = await supabase
      .from('appliances')
      .insert([
        {
          user_id: user.id,
  
          name,
          brand,
          model,
          category,
          purchase_date: purchaseDate,
          warranty_expiry: warrantyExpiry,
        },
      ])
  
    if (error) {
      console.log(error)
      alert(error.message)
      return
    }
  
    setName('')
    setBrand('')
    setModel('')
    setCategory('')
    setPurchaseDate('')
    setWarrantyYears('1')
  
    await fetchAppliances()
  
    setShowModal(false)
  }
  function getWarrantyStatus(date: string | null) {
    if (!date) return 'Unknown'

    const expiry = new Date(date)
    const today = new Date()

    const diffDays =
      (expiry.getTime() - today.getTime()) /
      (1000 * 60 * 60 * 24)

    if (diffDays < 0) {
      return 'Expired'
    }

    if (diffDays <= 30) {
      return 'Expiring Soon'
    }

    return 'Under Warranty'
  }

  useEffect(() => {
    fetchAppliances()
  
    const attention =
      searchParams.get('attention')
  
    if (attention === 'true') {
      setStatusFilter('attention')
    }
  }, [])

const filteredAppliances =
  appliances.filter((appliance) => {

    const matchesSearch =
      appliance.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )

    const matchesCategory =
      categoryFilter === 'all' ||
      appliance.category === categoryFilter

    const status =
      getWarrantyStatus(
        appliance.warranty_expiry
      )

      const matchesStatus =
      statusFilter === 'all' ||
    
      (statusFilter === 'active' &&
        status === 'Under Warranty') ||
    
      (statusFilter === 'expiring' &&
        status === 'Expiring Soon') ||
    
      (statusFilter === 'expired' &&
        status === 'Expired') ||
    
      (statusFilter === 'attention' &&
        (
          status === 'Expiring Soon' ||
          status === 'Expired'
        ))

    return (
      matchesSearch &&
      matchesCategory &&
      matchesStatus
    )
  })

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }

    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [showModal])

  return (
    <DashboardPage
      title="Appliances"
      description="Manage and monitor your connected appliances."
    >
  
<div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

  <div className="flex flex-1 flex-col gap-4 md:flex-row">

    <input
      type="text"
      placeholder="Search appliances..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
      className="flex-1 rounded-xl border border-gray-200 px-4 py-3"
    />

    <select
      value={categoryFilter}
      onChange={(e) =>
        setCategoryFilter(e.target.value)
      }
      className="rounded-xl border border-gray-200 px-4 py-3"
    >
      <option value="all">All Categories</option>
      <option value="Kitchen">Kitchen</option>
      <option value="Laundry">Laundry</option>
      <option value="AC">AC</option>
      <option value="Electronics">Electronics</option>
      <option value="Plumbing">Plumbing</option>
    </select>

    <select
      value={statusFilter}
      onChange={(e) =>
        setStatusFilter(e.target.value)
      }
      className="rounded-xl border border-gray-200 px-4 py-3"
    >
      <option value="all">
        All Warranty Status
      </option>
      <option value="active">
        Under Warranty
      </option>
      <option value="expiring">
        Expiring Soon
      </option>
      <option value="attention">
  Needs Attention
</option>
    </select>

  </div>

  <button
    onClick={() => setShowModal(true)}
    className="rounded-xl bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
  >
    + Add Appliance
  </button>

</div>

<p className="mb-4 text-sm text-gray-500">
  {filteredAppliances.length} appliance
  {filteredAppliances.length !== 1 ? 's' : ''}
</p>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredAppliances.map((appliance) => (
          <div
            key={appliance.id}
            onClick={() =>
              navigate(`/appliances/${appliance.id}`)
            }
            className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="mb-3">
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                    {appliance.category || 'Uncategorized'}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-gray-900">
                  {appliance.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {appliance.brand || 'Unknown'}
                  {appliance.model &&
                    ` • ${appliance.model}`}
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  getWarrantyStatus(
                    appliance.warranty_expiry
                  ) === 'Under Warranty'
                    ? 'bg-green-100 text-green-700'
                    : getWarrantyStatus(
                        appliance.warranty_expiry
                      ) === 'Expiring Soon'
                    ? 'bg-yellow-100 text-yellow-700'
                    : getWarrantyStatus(
                        appliance.warranty_expiry
                      ) === 'Expired'
                    ? 'bg-red-100 text-red-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {getWarrantyStatus(
                  appliance.warranty_expiry
                )}
              </span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
  className="
    w-full
    max-w-xl
    max-h-[90vh]
    overflow-y-auto
    rounded-3xl
    border
    border-gray-200
    bg-white
    p-8
    shadow-2xl
  "
>
          <div className="mb-8 flex items-start justify-between">
  <div>
    <h2 className="text-3xl font-bold text-gray-900">
      Add Appliance
    </h2>

    <p className="mt-1 text-sm text-gray-500">
      Store a new household asset.
    </p>
  </div>

  <button
    onClick={() => setShowModal(false)}
    className="text-2xl text-gray-400 transition hover:text-gray-700"
  >
    ✕
  </button>
</div>

            <div className="space-y-5">
            <div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Appliance Name
  </label>

  <input
    type="text"
    value={name}
    onChange={(e) =>
      setName(e.target.value)
    }
    className="w-full rounded-xl border border-gray-300 px-4 py-3"
  />
</div>

<div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Brand
  </label>

  <input
    type="text"
    value={brand}
    onChange={(e) =>
      setBrand(e.target.value)
    }
    className="w-full rounded-xl border border-gray-300 px-4 py-3"
  />
</div>

<div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Model
  </label>

  <input
    type="text"
    value={model}
    onChange={(e) =>
      setModel(e.target.value)
    }
    className="w-full rounded-xl border border-gray-300 px-4 py-3"
  />
</div>

<label className="mb-2 block text-sm font-medium text-gray-700">
  Category
</label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                
                className="w-full rounded-xl border border-gray-300 px-4 py-3"
                
              >
                <option value="">
                  Select Category
                </option>
                <option value="Kitchen">
                  Kitchen
                </option>
                <option value="Laundry">
                  Laundry
                </option>
                <option value="AC">
                  AC
                </option>
                <option value="Electronics">
                  Electronics
                </option>
                <option value="Plumbing">
                  Plumbing
                </option>
              </select>

              <div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Purchase On
  </label>

  <input
    type="date"
    value={purchaseDate}
    onChange={(e) => setPurchaseDate(e.target.value)}
   className="w-full rounded-xl border border-gray-300 px-4 py-3"
  />
</div>


<div>
  <label className="mb-2 block text-sm font-medium text-gray-700">
    Warranty Period
  </label>

  <div className="flex items-center gap-3">
    <input
      type="number"
      min="0"
      step="0.5"
      placeholder="2"
      value={warrantyYears}
      onChange={(e) => setWarrantyYears(e.target.value)}
      className="w-32 rounded-xl border border-gray-300 px-4 py-3"
    />

    <span className="text-sm font-medium text-gray-500">
      Years
    </span>
  </div>
</div>              

<div className="flex justify-end gap-3 border-t border-gray-100 pt-5">
                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="rounded-xl border border-gray-300 px-5 py-2.5 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <Button onClick={addAppliance}>
                  Save Appliance
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardPage>
  )
}

