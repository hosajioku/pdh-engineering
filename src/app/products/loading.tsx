import { Container } from '@/components/ui/container'

export default function ProductsLoading() {
  return (
    <div className="min-h-[60vh]">
      <div className="bg-primary py-16 md:py-20 animate-pulse">
        <Container>
          <div className="h-4 w-24 bg-white/20 rounded mb-4" />
          <div className="h-10 w-64 bg-white/20 rounded" />
          <div className="h-5 w-96 bg-white/10 rounded mt-4" />
        </Container>
      </div>
      <Container className="py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border-light p-6 animate-pulse">
              <div className="size-12 bg-background-alt rounded-lg mb-4" />
              <div className="h-5 w-40 bg-background-alt rounded mb-2" />
              <div className="h-4 w-full bg-background-alt rounded" />
              <div className="h-4 w-2/3 bg-background-alt rounded mt-1" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}
