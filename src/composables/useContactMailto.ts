import { computed } from 'vue';
import { useI18n } from '@/i18n';

// Exported as plain text too (not just baked into the mailto: URL) for PrintResume: a clickable
// "Enviar un correo" label is fine on screen or in an actual PDF viewer, but on a printed sheet
// there's nothing to click — the reader needs the address itself, visible.
export const CONTACT_EMAIL = 'rommelgarcia4b@gmail.com';

export function useContactMailto() {
  const { t } = useI18n();

  return computed(() => {
    const subject = encodeURIComponent(t('contact.emailSubject'));
    const body = encodeURIComponent(t('contact.emailBody'));
    return `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  });
}
