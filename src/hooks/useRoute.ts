import { useRoute } from 'vue-router'
import type { RouteLocationNormalizedLoaded } from 'vue-router'
const route: RouteLocationNormalizedLoaded = useRoute()
const keepAlive = route?.meta.keepAlive
