<script setup lang="ts">
import { onMounted, onScopeDispose, useTemplateRef, watchEffect, type WatchStopHandle } from 'vue'
import { useGalleryPreferences } from '../../data/galleryPreferences'
import { nativeExample } from './nativeExample'
import type { PlaygroundValues } from './types'
const props = defineProps<{ id: string; values: PlaygroundValues }>()
const { t, language } = useGalleryPreferences()
const container = useTemplateRef<HTMLDivElement>('container')
let stop: WatchStopHandle | undefined
onMounted(() => {
  stop = watchEffect(onCleanup => {
    const host = container.value
    if (!host) return
    const example = nativeExample(props.id, props.values, t, language.value)
    const cleanup = example.mount(host)
    onCleanup(() => { cleanup(); host.replaceChildren() })
  }, { flush: 'post' })
})
onScopeDispose(() => stop?.())
</script>

<template>
  <div ref="container" data-renderer="vanilla" class="native-component-preview" />
</template>
