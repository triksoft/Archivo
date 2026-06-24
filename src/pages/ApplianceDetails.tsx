import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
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

type Document = {
    id: string
    file_name: string
    file_url: string
  }

  type MaintenanceRecord = {
    id: string
    note: string
    service_date: string
  }

export function ApplianceDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [appliance, setAppliance] =
    useState<Appliance | null>(null)

  const [showEditModal, setShowEditModal] =
    useState(false)

  const [name, setName] = useState('')
  const [brand, setBrand] = useState('')
  const [model, setModel] = useState('')
  const [category, setCategory] = useState('')
  const [purchaseDate, setPurchaseDate] =
    useState('')
  const [warrantyExpiry, setWarrantyExpiry] =
    useState('')

    const [documents, setDocuments] = useState<Document[]>([])
    
    const [uploading, setUploading] = useState(false)
    const [manageDocuments, setManageDocuments] =
    useState(false)

    const [records, setRecords] =
  useState<MaintenanceRecord[]>([])

  const [manageRecords, setManageRecords] =
  useState(false)

const [showNoteModal, setShowNoteModal] =
  useState(false)

const [serviceDate, setServiceDate] =
  useState('')

const [note, setNote] =
  useState('')

  async function fetchAppliance() {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    
    if (!user) return
    
    const { data, error } = await supabase
      .from('appliances')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()

    if (!error && data) {
      setAppliance(data)
      setName(data.name || '')
      setBrand(data.brand || '')
      setModel(data.model || '')
      setCategory(data.category || '')
      setPurchaseDate(data.purchase_date || '')
      setWarrantyExpiry(
        data.warranty_expiry || ''
      )
    }
  }
  async function fetchDocuments() {
    if (!id) return
  
    const { data, error } = await supabase
      .from('appliance_documents')
      .select('*')
      .eq('appliance_id', id)
      .order('created_at', {
        ascending: false,
      })
  
    if (!error && data) {
      setDocuments(data)
    }
  }

  async function fetchRecords() {
    if (!id) return
  
    const { data, error } =
      await supabase
        .from('maintenance_records')
        .select('*')
        .eq('appliance_id', id)
        .order('service_date', {
          ascending: false,
        })
  
    if (!error && data) {
      setRecords(data)
    }
  }

  async function uploadDocument(file: File) {
    if (!id) return
  
    try {
      setUploading(true)
  
      const filePath =
        `${id}/${Date.now()}-${file.name}`
  
      const { error: uploadError } =
        await supabase.storage
          .from('appliance-documents')
          .upload(filePath, file)
  
          if (uploadError) {
            console.log(uploadError)
            alert(uploadError.message)
            return
          }
  
      const { data } = supabase.storage
        .from('appliance-documents')
        .getPublicUrl(filePath)
  
      const { error: insertError } =
        await supabase
          .from('appliance_documents')
          .insert([
            {
              appliance_id: id,
              file_name: file.name,
              file_url: data.publicUrl,
            },
          ])
  
          if (insertError) {
            console.log(insertError)
            alert(insertError.message)
            return
          }
  
      await fetchDocuments()
    } finally {
      setUploading(false)
    }
  }
  
  async function deleteDocument(doc: Document) {
    const confirmed = window.confirm(
      `Delete ${doc.file_name}?`
    )
  
    if (!confirmed) return
  
    const path = decodeURIComponent(
      doc.file_url.split(
        '/storage/v1/object/public/appliance-documents/'
      )[1]
    )
  
    const { error: storageError } =
      await supabase.storage
        .from('appliance-documents')
        .remove([path])
  
    if (storageError) {
      alert(storageError.message)
      return
    }
  
    const { error: dbError } =
      await supabase
        .from('appliance_documents')
        .delete()
        .eq('id', doc.id)
  
    if (dbError) {
      alert(dbError.message)
      return
    }
  
    fetchDocuments()
  }
  async function addRecord() {
    if (!note.trim()) return
  
    const { error } =
      await supabase
        .from('maintenance_records')
        .insert([
          {
            appliance_id: id,
            note,
            service_date: serviceDate,
          },
        ])
  
    if (!error) {
      setNote('')
      setServiceDate('')
      setShowNoteModal(false)
  
      fetchRecords()
    }
  }

  useEffect(() => {
    fetchAppliance()
    fetchDocuments()
    fetchRecords()
  }, [id])
  async function deleteRecord(recordId: string) {
    const confirmed = window.confirm(
      'Delete this maintenance record?'
    )
  
    if (!confirmed) return
    
  
    const { error } = await supabase
      .from('maintenance_records')
      .delete()
      .eq('id', recordId)
  
    if (!error) {
      fetchRecords()
    }
  }
  async function deleteAppliance() {
    const confirmed = window.confirm(
      'Are you sure you want to delete this appliance?'
    )
  
    if (!confirmed || !appliance) return
  
    const {
      data: { user },
    } = await supabase.auth.getUser()
  
    if (!user) {
      alert('You must be logged in')
      return
    }
  
    const { error } = await supabase
      .from('appliances')
      .delete()
      .eq('id', appliance.id)
      .eq('user_id', user.id)
  
    if (!error) {
      navigate('/appliances')
    } else {
      alert('Failed to delete appliance')
    }
  }

  async function updateAppliance() {
    if (!appliance) return

    const { error } = await supabase
      .from('appliances')
      .update({
        name,
        brand,
        model,
        category,
        purchase_date: purchaseDate,
        warranty_expiry: warrantyExpiry,
      })
      .eq('id', appliance.id)

    if (!error) {
      await fetchAppliance()
      setShowEditModal(false)
    } else {
      alert('Failed to update appliance')
    }
  }
  
function getWarrantyStatus(date: string | null) {
  if (!date) return 'Unknown'

  const expiry = new Date(date)
  const today = new Date()

  const diffDays =
    (expiry.getTime() - today.getTime()) /
    (1000 * 60 * 60 * 24)

  if (diffDays < 0) return 'Expired'
  if (diffDays <= 30) return 'Expiring Soon'

  return 'Under Warranty'
}

  if (!appliance) {
    return (
      <div className="p-8">
        Loading...
      </div>
    )
  }


return (
  <>
    <div className="mx-auto max-w-7xl p-8">
      {/* Back */}

      <button
        onClick={() => navigate('/appliances?add=true')}
        className="mb-8 text-gray-600 hover:text-black"
      >
        ← Back to Appliances
      </button>

      {/* Hero Section */}

<div className="mb-8 rounded-[32px] border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 shadow-sm">
  <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

    <div className="flex items-start gap-6">

      <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-5xl shadow-sm">
        📱
      </div>

      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-bold tracking-tight">
            {appliance.name}
          </h1>

          <span
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              getWarrantyStatus(appliance.warranty_expiry) ===
              'Under Warranty'
                ? 'bg-green-100 text-green-700'
                : getWarrantyStatus(appliance.warranty_expiry) ===
                  'Expiring Soon'
                ? 'bg-yellow-100 text-yellow-700'
                : getWarrantyStatus(appliance.warranty_expiry) ===
                  'Expired'
                ? 'bg-red-100 text-red-700'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {getWarrantyStatus(
              appliance.warranty_expiry
            )}
          </span>
        </div>

        <p className="text-lg text-gray-500">
          {appliance.brand || 'Unknown Brand'}
          {appliance.model &&
            ` • ${appliance.model}`}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">

          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-xs text-gray-500">
              Documents
            </p>
            <p className="font-semibold">
              {documents.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-xs text-gray-500">
              Records
            </p>
            <p className="font-semibold">
              {records.length}
            </p>
          </div>

          <div className="rounded-2xl bg-white px-4 py-3 shadow-sm">
            <p className="text-xs text-gray-500">
              Category
            </p>
            <p className="font-semibold">
              {appliance.category || '-'}
            </p>
          </div>

        </div>
      </div>
    </div>

    <div className="flex gap-3">

      <button
        onClick={() =>
          setShowEditModal(true)
        }
        className="rounded-2xl border bg-white px-6 py-3 shadow-sm hover:bg-gray-50"
      >
        Edit
      </button>

      <button
        onClick={deleteAppliance}
        className="rounded-2xl border border-red-200 bg-white px-6 py-3 text-red-600 shadow-sm hover:bg-red-50"
      >
        Delete
      </button>

    </div>
  </div>
</div>


      {/* Top Grid */}

     
      <div className="grid gap-6 lg:grid-cols-4">

        {/* Documents */}

<div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm lg:col-span-3">
<div className="flex items-center justify-between">
  <h2 className="text-2xl font-semibold">
    Documents
  </h2>

  <button
    onClick={() =>
      setManageDocuments(
        !manageDocuments
      )
    }
    className="rounded-lg border px-4 py-2 hover:bg-gray-50"
  >
    {manageDocuments
      ? 'Done'
      : 'Manage'}
  </button>
</div>

  <p className="mt-1 text-gray-500">
    Manuals, receipts and warranty documents.
  </p>

  <div className="mt-8">
    {documents.length === 0 ? (
      <div className="rounded-xl border border-dashed p-10 text-center">
        <div className="flex flex-col items-center">
          <div className="mb-4 text-5xl">
            📄
          </div>

          <p className="text-gray-500">
            No documents uploaded yet
          </p>

          <label className="mt-4 cursor-pointer rounded-lg border px-4 py-2 hover:bg-gray-50">
            {uploading
              ? 'Uploading...'
              : 'Upload Document'}

            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                const file =
                  e.target.files?.[0]

                if (file) {
                  uploadDocument(file)
                }
              }}
            />
          </label>
        </div>
      </div>
    ) : (
      <>
        <div className="space-y-3">
        {documents.map((doc) => (
                <div
                    key={doc.id}
                    className="
                    group
                    flex
                    items-center
                    justify-between
                    rounded-2xl
                    border
                    border-gray-200
                    bg-white
                    p-5
                    transition-all
                    duration-200
                    hover:-translate-y-0.5
                    hover:shadow-md
                    "
                >
                    <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-xl">
                        📄
                    </div>

                    <div>
                        <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-medium hover:text-blue-600"
                        >
                        {doc.file_name}
                        </a>

                        <p className="text-sm text-gray-500">
                        Stored document
                        </p>
                    </div>
                    </div>

                    <div className="flex items-center gap-2">

                    <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="
                        rounded-lg
                        px-3
                        py-2
                        text-sm
                        text-gray-500
                        hover:bg-gray-100
                        "
                    >
                        Open
                    </a>

                    {manageDocuments && (
                        <button
                        onClick={() =>
                            deleteDocument(doc)
                        }
                        className="
                            rounded-lg
                            border
                            border-red-200
                            px-3
                            py-2
                            text-sm
                            text-red-600
                            hover:bg-red-50
                        "
                        >
                        Delete
                        </button>
                    )}
                    </div>
                </div>
                ))}
        </div>
        {manageDocuments && (
        <label className="mt-4 inline-block cursor-pointer rounded-lg border px-4 py-2 hover:bg-gray-50">
            + Add Document

            <input
            type="file"
            className="hidden"
            onChange={(e) => {
                const file = e.target.files?.[0]

                if (file) {
                uploadDocument(file)
                }
            }}
            />
        </label>
        )}
      </>
    )}
  </div>
</div>

        {/* Details */}

        <div className="rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="mb-6 text-2xl font-semibold">
            Details
          </h2>

          <div className="space-y-8">

                <div className="flex items-start gap-3">
                    <span className="text-lg">📦</span>

                    <div>
                    <p className="text-sm text-gray-500">
                        Category
                    </p>

                    <p className="font-medium">
                        {appliance.category || '-'}
                    </p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <span className="text-lg">🛒</span>

                    <div>
                    <p className="text-sm text-gray-500">
                        Purchase Date
                    </p>

                    <p className="font-medium">
                        {appliance.purchase_date || '-'}
                    </p>
                    </div>
                </div>

                <div className="flex items-start gap-3">
                    <span className="text-lg">🛡️</span>

                    <div>
                    <p className="text-sm text-gray-500">
                        Warranty Expiry
                    </p>

                    <p className="font-medium">
                        {appliance.warranty_expiry || '-'}
                    </p>
                    </div>
                </div>
                </div>      
                </div>
                </div>

            {/* Service History */}

            <div className="mt-8 rounded-[32px] border border-gray-200 bg-white p-8 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                <h2 className="text-2xl font-semibold">
                    Service History & Notes
                </h2>

                <p className="text-gray-500">
                    Track maintenance and repairs.
                </p>
                </div>

                <button
                onClick={() =>
                    setManageRecords(!manageRecords)
                }
                className="rounded-lg border px-4 py-2 hover:bg-gray-50"
                >
                {manageRecords ? 'Done' : 'Manage'}
                </button>
            </div>

            <div className="mt-8">
                {records.length === 0 ? (
                <div className="rounded-xl border border-dashed py-12 text-center">
                    <p className="text-sm text-gray-500">
                    No maintenance records yet
                    </p>
                </div>
                ) : (
                <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />

                    <div className="space-y-8">
                    {records.map((record) => (
                        <div
                        key={record.id}
                        className="relative pl-12"
                        >
                        <div className="absolute left-0 top-2 h-8 w-8 rounded-full border-4 border-white bg-blue-500 shadow-sm" />

                        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                            <div className="flex items-start justify-between">
                            <div>
                                <p className="font-semibold">
                                {record.note}
                                </p>

                                <p className="mt-2 text-sm text-gray-500">
                                {new Date(
                                    record.service_date
                                ).toLocaleDateString()}
                                </p>
                            </div>

                            {manageRecords && (
                                <button
                                onClick={() =>
                                    deleteRecord(record.id)
                                }
                                className="rounded-lg border border-red-200 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
                                >
                                Delete
                                </button>
                            )}
                            </div>
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
                )}

                {manageRecords && (
                <div className="mt-6">
                    <button
                    onClick={() =>
                        setShowNoteModal(true)
                    }
                    className="rounded-lg border px-4 py-2 hover:bg-gray-50"
                    >
                    + Add Record
                    </button>
                </div>
                )}
            </div>
            </div>

            {/* Add Record Modal */}

            {showNoteModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                <div className="w-full max-w-md rounded-2xl bg-white p-6">
                <h2 className="mb-4 text-xl font-semibold">
                    Add Maintenance Record
                </h2>

                <div className="space-y-4">
                    <input
                    type="date"
                    value={serviceDate}
                    onChange={(e) =>
                        setServiceDate(e.target.value)
                    }
                    className="w-full rounded-lg border p-3"
                    />

                    <textarea
                    value={note}
                    onChange={(e) =>
                        setNote(e.target.value)
                    }
                    placeholder="Describe the service performed..."
                    className="w-full rounded-lg border p-3"
                    rows={4}
                    />

                    <div className="flex justify-end gap-3">
                    <button
                        onClick={() =>
                        setShowNoteModal(false)
                        }
                        className="rounded-lg border px-4 py-2"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={addRecord}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                        Save
                    </button>
                    </div>
                </div>
                </div>
            </div>
            )}


    {/* Edit Modal */}

    {showEditModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Edit Appliance
            </h2>

            <button
              onClick={() =>
                setShowEditModal(false)
              }
              className="text-xl text-gray-500"
            >
              ✕
            </button>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full rounded-lg border p-3"
              placeholder="Appliance Name"
            />

            <input
              type="text"
              value={brand}
              onChange={(e) =>
                setBrand(e.target.value)
              }
              className="w-full rounded-lg border p-3"
              placeholder="Brand"
            />

            <input
              type="text"
              value={model}
              onChange={(e) =>
                setModel(e.target.value)
              }
              className="w-full rounded-lg border p-3"
              placeholder="Model"
            />

            <input
              type="text"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="w-full rounded-lg border p-3"
              placeholder="Category"
            />
            
            <label className="mb-2 block text-sm font-medium text-gray-700">
    Purchased On
  </label>

            <input
              type="date"
              value={purchaseDate}
              onChange={(e) =>
                setPurchaseDate(
                  e.target.value
                )
              }
              className="w-full rounded-lg border p-3"
            />


<label className="mb-2 block text-sm font-medium text-gray-700">
    Warranty Expiry
  </label>

            <input
              type="date"
              value={warrantyExpiry}
              onChange={(e) =>
                setWarrantyExpiry(
                  e.target.value
                )
              }
              className="w-full rounded-lg border p-3"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setShowEditModal(false)
                }
                className="rounded-lg border px-4 py-2"
              >
                Cancel
              </button>

              <button
                onClick={updateAppliance}
                className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    )}
    </div>
  </>
)


}

