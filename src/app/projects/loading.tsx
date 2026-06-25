import { Container } from '@/components/ui/container'

export default function ProjectsLoading() {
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border-light overflow-hidden animate-pulse">
              <div className="h-48 bg-background-alt" />
              <div className="p-6 space-y-3">
                <div className="h-4 w-20 bg-background-alt rounded" />
                <div className="h-5 w-48 bg-background-alt rounded" />
                <div className="h-4 w-full bg-background-alt rounded" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  )
}
