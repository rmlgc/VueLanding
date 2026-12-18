import { computed } from 'vue';
import { useI18n } from '@/i18n';

export function useContactMailto() {
  const { t } = useI18n();

  return computed(() => {
    const subject = encodeURIComponent(t('contact.emailSubject'));
    const body = encodeURIComponent(t('contact.emailBody'));
    return `mailto:rommelgarcia4b@gmail.com?subject=${subject}&body=${body}`;
  });
}
