import Vue3OpenLayers, {
  Layers,
  Map,
  Sources,
} from 'vue3-openlayers';

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(Vue3OpenLayers, Map,
  Layers,
  Sources,)
})