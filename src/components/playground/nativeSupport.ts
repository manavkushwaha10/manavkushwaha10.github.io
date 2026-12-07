const nativeIds = new Set(['tabs','pagination','tree-view','top-menu','collapsible','accordion','choice-chips','category-scroller','rating-picker','tone-picker','slider'])
export function supportsNative(id: string) { return nativeIds.has(id) }
const unsupported: Record<string, readonly string[]> = {
  tabs: ['animateContent'],
  pagination: ['animated'],
  'choice-chips': ['animate'],
  'top-menu': ['indicator','underlineOrigin','viewport','modal','defaultMobileOpen','currentPath','value','mobileBreakpoint'],
}
export function nativeControlAvailable(id: string, key: string) { return !unsupported[id]?.includes(key) }
