import { Platform } from 'react-native';

/** The address of the page on web; an empty string on native or without a window. */
export function currentPageHref(): string {
  return Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.href : '';
}
