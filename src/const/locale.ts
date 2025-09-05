// 国际化配置
export const DEFAULT_LANG = 'zh-CN';
export const LOCALE_COOKIE = 'LOCALE';

// 支持的语言列表
export const supportLocales = [
  'en-US',
  'zh-CN',
  'zh-TW',
  'ja-JP',
  'ko-KR',
];

/**
 * 检查语言是否支持
 * @param locale
 */
export const isLocaleNotSupport = (locale: string) => !supportLocales.includes(locale);