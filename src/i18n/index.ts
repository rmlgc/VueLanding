import { ref, computed } from 'vue';
import es from './locales/es';
import en from './locales/en';

export type Locale = 'es' | 'en';

const messages: Record<Locale, any> = {
  es,
  en
};

function getInitialLocale(): Locale {
  const saved = localStorage.getItem('user-locale') as Locale | null;
  if (saved && (saved === 'es' || saved === 'en')) {
    return saved;
  }
  
  const browserLang = navigator.language || (navigator as any).userLanguage || '';
  if (browserLang.toLowerCase().startsWith('en')) {
    return 'en';
  }
  
  // Default and fallback: Spanish ('es')
  return 'es';
}

const currentLocale = ref<Locale>(getInitialLocale());

// Update html tag lang attribute
if (typeof document !== 'undefined') {
  document.documentElement.lang = currentLocale.value;
}

export function setLocale(newLocale: Locale) {
  if (newLocale === 'es' || newLocale === 'en') {
    currentLocale.value = newLocale;
    localStorage.setItem('user-locale', newLocale);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLocale;
    }
  }
}

export function toggleLocale() {
  const next = currentLocale.value === 'es' ? 'en' : 'es';
  setLocale(next);
}

export function t(path: string, params?: Record<string, string | number>): string {
  const keys = path.split('.');
  let current: any = messages[currentLocale.value];
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      // Fallback to Spanish if key missing in English
      let fallbackCurrent: any = messages.es;
      for (const fKey of keys) {
        if (fallbackCurrent && typeof fallbackCurrent === 'object' && fKey in fallbackCurrent) {
          fallbackCurrent = fallbackCurrent[fKey];
        } else {
          return path;
        }
      }
      current = fallbackCurrent;
      break;
    }
  }

  if (typeof current !== 'string') {
    return path;
  }

  if (params) {
    return Object.entries(params).reduce((acc, [paramKey, val]) => {
      return acc.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(val));
    }, current);
  }

  return current;
}

export function tm<T = any>(path: string): T {
  const keys = path.split('.');
  let current: any = messages[currentLocale.value];
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      let fallbackCurrent: any = messages.es;
      for (const fKey of keys) {
        if (fallbackCurrent && typeof fallbackCurrent === 'object' && fKey in fallbackCurrent) {
          fallbackCurrent = fallbackCurrent[fKey];
        } else {
          return [] as unknown as T;
        }
      }
      current = fallbackCurrent;
      break;
    }
  }

  return current as T;
}

export function useI18n() {
  return {
    locale: computed(() => currentLocale.value),
    setLocale,
    toggleLocale,
    t,
    tm
  };
}
