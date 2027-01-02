export function JsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Party of Parents',
        url: 'https://party-of-parents.vercel.app',
        logo: 'https://party-of-parents.vercel.app/logo.png',
        description:
          'Party of Parents connects Florida families for parental advocacy, education engagement, and civic participation.',
        areaServed: {
          '@type': 'State',
          name: 'Florida',
        },
      },
      {
        '@type': 'WebSite',
        name: 'Party of Parents',
        url: 'https://party-of-parents.vercel.app',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://party-of-parents.vercel.app/civic?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
