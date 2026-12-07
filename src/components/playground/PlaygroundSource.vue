<script setup lang="ts">
import { computed } from 'vue'
import { useGalleryPreferences } from '../../data/galleryPreferences'
import PlaygroundCode from './PlaygroundCode.vue'
import { exampleCode } from './code'
import { supportsNative } from './nativeSupport'
import { nativeExample } from './nativeExample'
import type { PlaygroundDefinition, PlaygroundValues, PreviewEnvironment } from './types'

const { definition, values, radius } = defineProps<{ definition: PlaygroundDefinition; values: PlaygroundValues; radius: PreviewEnvironment['radius'] }>()
const emit = defineEmits<{ notify: [message: string] }>()
const { t, language } = useGalleryPreferences()
const native = computed(() => values.renderer === 'vanilla' && supportsNative(definition.id))
const source = computed(() => native.value ? nativeExample(definition.id, values, t, language.value).source : exampleCode(definition, values, t, language.value, radius))
</script>

<template>
  <PlaygroundCode :source="source" :language="native || definition.family === 'overlay' && values.renderer === 'vanilla' ? 'javascript' : 'vue'" @notify="emit('notify', $event)" />
</template>
