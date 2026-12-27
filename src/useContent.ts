import type { i18n as I18next } from 'i18next';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { contentIn, type Content } from './content';

export function useContent(): Content {
  const { i18n }: { i18n: I18next } = useTranslation();
  return useMemo((): Content => contentIn(i18n.language), [i18n.language]);
}
