import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import apostrophe from '@apostrophecms/apostrophe-astro';

export default defineConfig({
  output: 'server',
  server: {
    port: process.env.PORT ? parseInt(process.env.PORT) : 4321,
    // Required for some hosting, like Heroku
    // host: true
  },
  adapter: node({
    mode: 'standalone'
  }),
  security: {
    allowedDomains: [
      {
        // Placeholder: replace with a wildcard matching the staging and
        // prod domains in backend/domains.js
        hostname: '**.example.com',
        protocol: 'https',
      },
    ],
  },
  integrations: [
    apostrophe({
      aposHost: 'http://localhost:3000',
      widgetsMapping: './src/widgets',
      templatesMapping: './src/templates',
      includeResponseHeaders: [
        'content-security-policy',
        'strict-transport-security',
        'x-frame-options',
        'referrer-policy',
        'cache-control'
      ],
      excludeRequestHeaders: [
        // Must exclude this for separate apostrophe and astro hosting to work
        // 'host'
      ],
      proxyRoutes: [
        // OAuth discovery for the MCP server (RFC 8414 and 9728). Apostrophe
        // answers these outside /api/v1, so without this the page renderer
        // answers them with HTML and MCP clients can't connect
        '/.well-known/[...slug]'
      ]
    })
  ],
  vite: {
    ssr: {
      // Do not externalize the @apostrophecms/apostrophe-astro plugin, we need
      // to be able to use virtual: URLs there
      noExternal: [ '@apostrophecms/apostrophe-astro' ],
    },
    css: {
      preprocessorOptions: {
        scss: {
          // The styles share their source with the single-site starter kit,
          // which can be hosted under a path prefix. Every site here is
          // served from the root of its own hostname, so the prefix is empty
          additionalData: '$base-path: "";',
          silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin'],
        }
      }
    }
  }
});
