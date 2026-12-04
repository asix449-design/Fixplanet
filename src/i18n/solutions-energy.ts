import {
  getEnergyEncyclopediaMeta,
  energyEncyclopediaMeta,
  type EnergyDetailCopy,
  type EnergyEncyclopedia,
  type EnergyEncyclopediaSlug,
} from '../data/solutions-energy';
import type { Locale } from './config';
import { detail as enDetail } from './solutions-energy-en';
import { detail as lvDetail } from './solutions-energy-lv';
import { detail as plDetail } from './solutions-energy-pl';
import { detail as ruDetail } from './solutions-energy-ru';

const detailCopy: Record<Locale, Record<EnergyEncyclopediaSlug, EnergyDetailCopy>> = {
  en: enDetail,
  ru: ruDetail,
  pl: plDetail,
  lv: lvDetail,
};

export const energyDetailHeadings: Record<
  Locale,
  { what: string; why: string; read: string; limits: string }
> = {
  en: {
    what: 'What it is',
    why: 'Where it already works',
    read: 'How to read the numbers',
    limits: 'Limits',
  },
  ru: {
    what: 'Что это',
    why: 'Где это уже работает',
    read: 'Как читать цифры',
    limits: 'Ограничения',
  },
  pl: {
    what: 'Czym to jest',
    why: 'Gdzie to już działa',
    read: 'Jak czytać liczby',
    limits: 'Ograniczenia',
  },
  lv: {
    what: 'Kas tas ir',
    why: 'Kur tas jau darbojas',
    read: 'Kā lasīt skaitļus',
    limits: 'Ierobežojumi',
  },
};

export function getEnergyEncyclopediaBySlug(
  locale: Locale,
  slug: string,
): EnergyEncyclopedia | undefined {
  const meta = getEnergyEncyclopediaMeta(slug);
  if (!meta) return undefined;
  const fields = detailCopy[locale][meta.slug] ?? detailCopy.en[meta.slug];
  return { ...meta, ...fields };
}

export function getEnergyEncyclopediaPages(locale: Locale): EnergyEncyclopedia[] {
  const fields = detailCopy[locale];
  return energyEncyclopediaMeta.map((meta) => ({
    ...meta,
    ...(fields[meta.slug] ?? detailCopy.en[meta.slug]),
  }));
}
