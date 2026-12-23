import { ref, computed, watchEffect } from 'vue';

// Deliberately not persisted across reloads (same pattern as useContentMode): every fresh load
// starts from the device/browser defaults (font size via rem, prefers-reduced-motion, color
// scheme) and the visitor opts into any override only for the current session.

// 1 is "la configuración actual" (already responsive via rem/clamp) — steps only nudge up/down
// from there. Going below 0.875 was considered and dropped: shrinking body text below that
// undermines the whole point of an accessibility control, it doesn't serve anyone.
const FONT_SCALE_STEPS = [0.875, 1, 1.125, 1.25, 1.375, 1.5] as const;
const DEFAULT_FONT_SCALE_INDEX = FONT_SCALE_STEPS.indexOf(1);

const fontScaleIndex = ref(DEFAULT_FONT_SCALE_INDEX);
const reducedMotion = ref(false);
const highContrast = ref(false);

const fontScale = computed(() => FONT_SCALE_STEPS[fontScaleIndex.value]);

export function increaseFontScale() {
  fontScaleIndex.value = Math.min(fontScaleIndex.value + 1, FONT_SCALE_STEPS.length - 1);
}

export function decreaseFontScale() {
  fontScaleIndex.value = Math.max(fontScaleIndex.value - 1, 0);
}

export function resetFontScale() {
  fontScaleIndex.value = DEFAULT_FONT_SCALE_INDEX;
}

export function toggleReducedMotion() {
  reducedMotion.value = !reducedMotion.value;
}

export function toggleHighContrast() {
  highContrast.value = !highContrast.value;
}

export function prefersReducedMotionSystem(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Combines the visitor's explicit in-session toggle with the OS/browser preference, so any
// script-driven animation (that CSS alone can't neutralize) can check a single source of truth.
export function shouldReduceMotion(): boolean {
  return reducedMotion.value || prefersReducedMotionSystem();
}

if (typeof document !== 'undefined') {
  watchEffect(() => {
    document.documentElement.style.setProperty('--a11y-font-scale', String(fontScale.value));
    document.documentElement.classList.toggle('a11y-reduced-motion', reducedMotion.value);
    document.documentElement.classList.toggle('a11y-high-contrast', highContrast.value);
  });
}

export function useAccessibility() {
  return {
    fontScale,
    fontScaleIndex: computed(() => fontScaleIndex.value),
    fontScaleStepsCount: FONT_SCALE_STEPS.length,
    isMinFontScale: computed(() => fontScaleIndex.value === 0),
    isMaxFontScale: computed(() => fontScaleIndex.value === FONT_SCALE_STEPS.length - 1),
    isDefaultFontScale: computed(() => fontScaleIndex.value === DEFAULT_FONT_SCALE_INDEX),
    increaseFontScale,
    decreaseFontScale,
    resetFontScale,
    reducedMotion: computed(() => reducedMotion.value),
    toggleReducedMotion,
    highContrast: computed(() => highContrast.value),
    toggleHighContrast
  };
}
