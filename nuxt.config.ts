import tailwindcss from "@tailwindcss/vite";
// Configure the api call to the backend server
// to be for the "http://127.0.0.1:5000/api/" using axios

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  compatibilityDate: "2025-07-15",
  // Make the ssr false to avoid error with vue3-openlayers and ol package
  ssr: false,
  // compatibilityDate: '2025-05-15',
  app: {
    head: {
      title: "Geo-Health",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content: "A dashboard visualizing Health Service in Sudan.",
        },
      ],
      link: [
        // { rel: 'icon', type: 'image/x-icon', href: '/favicon3.ico' }
      ],
    },
  },
  nitro: {
    devProxy: {
      // Intercepts all frontend requests starting with /api
      '/api': {
        // Forwards requests to your local backend server
        target: 'http://127.0.0.1:5000/', 
        changeOrigin: true,
        prependPath: true,
      },
    },},
  // runtimeConfig: {
    
  //   serverMiddleware: 
  //   [
  //   {
  //   path: "/api",
  //   handler: "http://127.0.0.1:5000/", //The backend is http://127.0.0.1`:5000/ and the frontend is http://localhost:3000/ so we need to proxy the api calls to the backend server 
  //   }
  // ],
    // public: {
    //   apiBaseUrl: "http://127.0.0.1:5000/",
    // },
    // axios: {
    //   baseURL: "http://127.0.0.1:5000/", // My your backend API URL
    // },
  // },
  // devtools: { enabled: true },
  modules: [
    // '@nuxtjs/tailwindcss',
    // '@nuxtjs/vue3-openlayers',
    // '@pinia/nuxt'
  ],
  ////
  css: ["vue3-openlayers/vue3-openlayers.css", "~/assets/css/tailwind.css"],
  vite: {
    plugins: [
      tailwindcss(),
    ],
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit", "tailwindcss"],
    },
  },
});
