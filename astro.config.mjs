import { defineConfig } from 'astro/config'
import { unified } from '@astrojs/markdown-remark'
import mdx from '@astrojs/mdx'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'

import sitemap from '@astrojs/sitemap'
import { remarkReadingTime } from './utils/remark-reading-time.mjs'
import rehypeExternalLinks from 'rehype-external-links'
import icon from "astro-icon";


// https://astro.build/config
export default defineConfig({
  markdown: {
    processor: unified({
      rehypePlugins: [
        remarkReadingTime,
        rehypeSlug,
        [rehypeAutolinkHeadings,
          { behavior: 'append' }
        ],
        [
          rehypeExternalLinks,
          {
            rel: ['nofollow'],
            target: ['_blank']
          }
        ]
      ]
    })
  },
  site: 'https://dobladov.github.io',
  integrations: [icon(), mdx(), sitemap()]
})
