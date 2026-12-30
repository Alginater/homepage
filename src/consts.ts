import type { Locale } from './i18n';

export const SITE_TITLE = 'アルギネーター';
export const TECHNOLOGY_NAME = '二液混合型火元ゲル化消火剤・消火システム';

// ホームの試作用の紹介文と日付。公開原稿に合わせて更新する。
export const SITE_DESCRIPTION =
  '二つの液を混ぜてできるゲルで火元を覆うことによる、森林火災の効果的な消火の方法を提供します。';
export const SITE_UPDATED_AT = new Date('2026-12-30');

export const SITE_META: Record<
  Locale,
  {
    title: string;
    technologyName: string;
    description: string;
  }
> = {
  ja: {
    title: SITE_TITLE,
    technologyName: TECHNOLOGY_NAME,
    description: SITE_DESCRIPTION,
  },
  en: {
    title: 'Alginator',
    // 正式な英語名は未決定（仮訳）。決定後はここだけを変更すれば全ページに反映される。
    technologyName: 'Two-Liquid Fire Suppression System with an In Situ Gelling Agent',
    description:
      'Our system helps put out wildfires by spraying two liquids that mix at the source of the fire, forming a gel that coats the burning material.',
  },
};
