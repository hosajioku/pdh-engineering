import type { Metadata } from 'next'
import { PageHeader } from '@/components/ui/page-header'
import { Section } from '@/components/ui/section'
import { Container } from '@/components/ui/container'
import { SearchResults } from '@/components/search/search-results'

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search PDH Engineering for services, projects, products, and company information.',
  openGraph: {
    title: 'Search | PDH Engineering Limited',
    description: 'Search PDH Engineering for services, projects, products, and company information.',
  },
  twitter: {
    title: 'Search | PDH Engineering Limited',
    description: 'Search PDH Engineering for services, projects, products, and company information.',
  },
}

interface Props {
  searchParams: Promise<{ q?: string }>
}

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams
  const query = q || ''

  return (
    <>
      <PageHeader
        title="Search Results"
        description={query ? `Showing results for "${query}"` : 'Enter a search term to find what you\'re looking for.'}
        breadcrumbs={[{ label: 'Search', href: '/search' }]}
      />

      <Section>
        <Container narrow>
          <SearchResults query={query} />
        </Container>
      </Section>
    </>
  )
}
