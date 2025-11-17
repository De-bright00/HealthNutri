export default function BookingLoading() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="h-16 bg-background border-b border-border/10 animate-pulse" />
      <main className="flex-1 py-12 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="h-10 w-64 bg-foreground/10 rounded animate-pulse mb-2" />
            <div className="h-4 w-96 bg-foreground/10 rounded animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-96 bg-foreground/10 rounded-lg animate-pulse" />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
