import i18n from '../i18n';

/** Translate content phrases while keeping English content as a safe fallback. */
export function translateContent(value?: string) {
  if (!value) return value;

  return i18n.t(value, {
    ns: 'content',
    keySeparator: false,
    defaultValue: value,
  });
}
