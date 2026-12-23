import { watch, type Ref } from 'vue';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface FocusTrapOptions {
  // Moves focus inside the container as soon as it opens. Keep this off for anything that can
  // open without a direct user click (e.g. an auto-playing intro) — stealing focus there would
  // be jarring, not helpful.
  autoFocus?: boolean;
  returnFocusTo?: Ref<HTMLElement | null>;
}

// Keeps Tab cycling inside containerRef and Escape closing it, while active. Used by any
// drawer/dialog that opens over the page content (the a11y panel; optionally others) instead of
// duplicating the same keydown wiring per component.
export function useFocusTrap(
  containerRef: Ref<HTMLElement | null>,
  isActive: Ref<boolean>,
  options: FocusTrapOptions = {}
) {
  const { autoFocus = true, returnFocusTo } = options;

  const handleKeydown = (event: KeyboardEvent) => {
    const container = containerRef.value;
    if (!container) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      isActive.value = false;
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      el => el.offsetParent !== null
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  watch(isActive, active => {
    if (active) {
      document.addEventListener('keydown', handleKeydown);
      if (autoFocus) {
        requestAnimationFrame(() => {
          containerRef.value?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();
        });
      }
    } else {
      document.removeEventListener('keydown', handleKeydown);
      returnFocusTo?.value?.focus();
    }
  });
}
