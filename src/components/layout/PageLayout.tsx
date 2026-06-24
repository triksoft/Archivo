type PageLayoutProps = {
  title: string
  children?: React.ReactNode
}

export function PageLayout({ title, children }: PageLayoutProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-3xl font-semibold text-gray-900">{title}</h1>
      {children}
    </main>
  )
}
