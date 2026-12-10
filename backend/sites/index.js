/**
 * Shared Sites configuration
 *
 * Enabling and configuring a module here will allow the
 * module to be used as configured on all sites.
 *
 * Apostrophe configuration for your hosted sites.
 * Just one config for all of them; per-site config could be
 * user editable settings in @apostrophecms/global.
 */

const hasDeeplKey = Boolean(process.env.APOS_DEEPL_API_SECRET);

export default async function (site) {
  const config = {
    root: import.meta,
    // Theme name is globally available as apos.options.theme
    theme: site.theme,
    nestedModuleSubdirs: true,
    bundles: [ '@apostrophecms/blog' ],
    modules: {
      // Apostrophe module configuration

      // Note: most configuration occurs in the respective
      // modules' directories. See lib/@apostrophecms/assets/index.js for an example.

      // However any modules that are not present by default in Apostrophe must at
      // least have a minimal configuration here to turn them on: `moduleName: {}`
      '@apostrophecms/vite': {},

      // Manages apostrophe's overall asset pipeline
      '@apostrophecms/asset': {},

      // Manage page and piece SEO metadata
      '@apostrophecms/seo': {},

      // Manage site's favicon via the Global Settings menu
      '@apostrophecms/favicon': {},

      // Manage page and piece open graph data
      '@apostrophecms/open-graph': {},

      // Generate XML sitemaps
      '@apostrophecms/sitemap': {},

      // Widgets
      '@apostrophecms/rich-text-widget': {},
      '@apostrophecms/image-widget': {},
      '@apostrophecms/video-widget': {},
      'button-widget': {},
      'github-prs-widget': {},
      'hero-widget': {},
      'card-widget': {},
      'card-title-rt-widget': {
        extend: '@apostrophecms/rich-text-widget',
        options: {
          defaultData: { content: '<h3 class="card__title">My Card Title</h3>' }
        }
      },
      'card-content-rt-widget': {
        extend: '@apostrophecms/rich-text-widget',
        options: {
          defaultData: { content: '<p class="card__text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>' }
        }
      },
      'price-card-widget': {},

      // A page type for ordinary pages
      'default-page': {},

      // Extends @apostrophecms/blog
      article: {},

      // Extends @apostrophecms/blog-page.
      // Paginated index of articles, with "show pages" for individual articles
      'article-page': {},

      // Tease an article on any page
      'article-widget': {},

      // A piece type for categorizing articles
      'article-category': {},

      // Bylines for articles, optionally linked to a user
      author: {},

      // Import and export content
      '@apostrophecms/import-export': {},

      // The AI engine. Providers and keys are configured in
      // modules/@apostrophecms/ai
      '@apostrophecms/ai': {},

      // The core content assistant
      '@apostrophecms/assistant': {
        enabled: true
      },

      // The content MCP server. Turning it on also turns on OAuth.
      // MCP clients show this title as the server's name. The default,
      // the shortName, contains the site's _id in a multisite project
      '@apostrophecms/mcp': {
        enabled: true,
        options: {
          title: site.title
        }
      },
      // Automatic translation via DeepL is only turned on when
      // APOS_DEEPL_API_SECRET is set, so the site starts without a key
      '@apostrophecms-pro/automatic-translation': {
        options: {
          enabled: hasDeeplKey,
          provider: 'deepl'
        }
      },
      ...(hasDeeplKey && {
        '@apostrophecms-pro/automatic-translation-deepl': {}
      })
    }
  };

  /**
   * Allow each theme to modify the configuration object,
   * enabling additional modules etc.
   */
  const { default: theme } = await import(`./lib/theme-${site.theme}.js`);
  theme(site, config);

  return config;
};
