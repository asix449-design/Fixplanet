import type { Locale } from './config';

/**
 * Licence caption in the page language.
 * Only plain "public domain" licence strings are translated; CC BY, CC BY-SA,
 * CC0, GPL and every other licence string are returned unchanged.
 */

const PUBLIC_DOMAIN: Record<Locale, string> = {
  en: 'Public domain',
  ru: 'Общественное достояние',
  pl: 'Domena publiczna',
  lv: 'Sabiedriskais īpašums',
};

const US_GOVERNMENT: Record<Locale, string> = {
  en: 'US government',
  ru: 'правительство США',
  pl: 'rząd Stanów Zjednoczonych',
  lv: 'Amerikas Savienoto Valstu valdība',
};

const SITE_SCHEMATIC: Record<Locale, string> = {
  en: 'Site schematic on NASA Blue Marble',
  ru: 'Схема сайта на основе NASA Blue Marble',
  pl: 'Schemat serwisu na podstawie NASA Blue Marble',
  lv: 'Vietnes shēma uz NASA Blue Marble pamata',
};

export function licenseCaption(license: string, locale: Locale): string {
  if (locale === 'en' || !license) return license;
  const text = license.trim();

  if (/^(public domain|pd)$/i.test(text)) return PUBLIC_DOMAIN[locale];

  const qualified = text.match(/^public domain \((.+)\)$/i);
  if (qualified) {
    const inner = qualified[1].trim();
    if (/^us government$/i.test(inner)) {
      return `${PUBLIC_DOMAIN[locale]} (${US_GOVERNMENT[locale]})`;
    }
    return `${PUBLIC_DOMAIN[locale]} (${inner})`;
  }

  if (/^site schematic on nasa blue marble \(public domain\)$/i.test(text)) {
    return `${SITE_SCHEMATIC[locale]} (${PUBLIC_DOMAIN[locale]})`;
  }

  return license;
}
