import { ref, computed } from 'vue';

export type ContentMode = 'resumen' | 'completo';

// Every fresh load (reload or new tab) always starts in Modo Completo and the NavMenu intro
// demo animates it down to Modo Resumen a few seconds later — deliberately not persisted
// across reloads, so the demo (and its "full content exists" message) plays every time instead
// of only once. A manual toggle mid-session still works normally, it just isn't remembered
// past that page load.
const contentMode = ref<ContentMode>('completo');

export function setContentMode(mode: ContentMode) {
  if (mode === 'resumen' || mode === 'completo') {
    contentMode.value = mode;
  }
}

export function toggleContentMode() {
  setContentMode(contentMode.value === 'resumen' ? 'completo' : 'resumen');
}

export function useContentMode() {
  return {
    contentMode: computed(() => contentMode.value),
    isSummary: computed(() => contentMode.value === 'resumen'),
    setContentMode,
    toggleContentMode
  };
}
