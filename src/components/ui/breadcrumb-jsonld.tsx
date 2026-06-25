interface Crumb {
  label: string
  href: string
}

interface BreadcrumbJsonLdProps {
  items: Crumb[]
}

export function BreadcrumbJsonLd({ items }: BreadcrumbJsonLdProps) {
  const itemListElement = items.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.label,
    item: `https://pdhengineeringlimited.com${crumb.href}`,
  }))

  itemListElement.unshift({
    '@type': 'ListItem',
    position: 0,
    name: 'Home',
    item: 'https://pdhengineeringlimited.com/',
  })

  const json = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itemListElement.map((item, i) => ({ ...item, position: i + 1 })),
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  )
}
