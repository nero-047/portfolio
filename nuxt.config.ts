export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/broadsheet.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      link: [{ rel: 'icon', href: '/favicon.ico', sizes: 'any' }, { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' }],
      script: [
        {
          key: 'intro-gate',
          // Blocking, before first paint. With motion allowed, .js-motion arms the
          // reveal-on-scroll effects (so nothing flashes in and then hides). Returning
          // visitors (cookie) and reduced-motion users skip the homepage intro.
          // See assets/css/broadsheet.css and utils/intro.ts.
          innerHTML: `(function(){try{var e=document.documentElement,r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r)e.classList.add('js-motion');if(r||/(?:^|; )rt_intro_seen=1/.test(document.cookie))e.classList.add('rt-intro-seen')}catch(_){}})();`,
          tagPriority: 'critical'
        }
      ]
    },
    // Page-to-page view transitions; each page sets its own slide direction.
    viewTransition: true
  },

  // Installs Nuxt's view-transition router plugin (the app option above only sets defaults).
  experimental: {
    viewTransition: true
  },

  vite: {
    server: {
      // Dev server only: allow ngrok tunnels (a leading dot matches any subdomain).
      allowedHosts: ['.ngrok-free.app', '.ngrok.app', '.ngrok.io']
    }
  },

  nitro: {
    preset: 'static',
    prerender: {
      // The homepage links every case file, so crawling from / finds them all.
      crawlLinks: true,
      // Emit /case-files/x.html, so Cloudflare Pages serves the canonical URL (no trailing
      // slash) directly. As x/index.html it answered every one with a 308 to x/.
      autoSubfolderIndex: false
    }
  }
})
