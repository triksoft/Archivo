type ApplianceCardProps = {
    name: string
    brand: string | null
    model: string | null
    category: string | null
    purchaseDate: string | null
    warrantyExpiry: string | null
  }
  
  export function ApplianceCard({
    name,
    brand,
    model,
    category,
    purchaseDate,
    warrantyExpiry,
  }: ApplianceCardProps) {
    return (
      <div className="rounded-2xl border bg-white p-5 shadow-sm">
        <h3 className="text-lg font-semibold">
          {name}
        </h3>
  
        <div className="mt-3 space-y-1 text-sm">
          <p>Brand: {brand || '-'}</p>
          <p>Model: {model || '-'}</p>
          <p>Category: {category || '-'}</p>
          <p>Purchase: {purchaseDate || '-'}</p>
          <p>Warranty: {warrantyExpiry || '-'}</p>
        </div>
      </div>
    )
  }