import { useEffect } from 'react'

interface MetaTagsConfig {
  title?: string
  description?: string
  url?: string
  image?: string
}

export function useMetaTags(config: MetaTagsConfig) {
  useEffect(() => {
    // Update title
    if (config.title) {
      document.title = config.title
    }

    // Update or create meta description
    let descMeta = document.querySelector('meta[name="description"]')
    if (!descMeta) {
      descMeta = document.createElement('meta')
      descMeta.setAttribute('name', 'description')
      document.head.appendChild(descMeta)
    }
    if (config.description) {
      descMeta.setAttribute('content', config.description)
    }

    // Update or create Open Graph tags
    const ogTags = [
      { property: 'og:url', content: config.url },
      { property: 'og:title', content: config.title },
      { property: 'og:description', content: config.description },
      { property: 'og:image', content: config.image }
    ]

    ogTags.forEach(({ property, content }) => {
      if (!content) return
      
      let meta = document.querySelector(`meta[property="${property}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('property', property)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    })

    // Update or create Twitter Card tags
    const twitterTags = [
      { name: 'twitter:url', content: config.url },
      { name: 'twitter:title', content: config.title },
      { name: 'twitter:description', content: config.description },
      { name: 'twitter:image', content: config.image }
    ]

    twitterTags.forEach(({ name, content }) => {
      if (!content) return
      
      let meta = document.querySelector(`meta[name="${name}"]`)
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', name)
        document.head.appendChild(meta)
      }
      meta.setAttribute('content', content)
    })

    // Cleanup function to restore original values if needed
    return () => {
      // You can optionally restore default values here
    }
  }, [config.title, config.description, config.url, config.image])
}

