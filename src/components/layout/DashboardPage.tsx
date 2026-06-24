type DashboardPageProps = {
  title: string
  description?: string
  children?: React.ReactNode
}

export function DashboardPage({ title, description, children }: DashboardPageProps) {
  return (
    <div className="space-y-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="text-base text-muted">{description}</p>
        )}
      </header>
      {children}
    </div>
  )
}
