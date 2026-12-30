import type { ImageMetadata } from 'astro';

export interface Member {
  /** 氏名 */
  name: string;
  /** ローマ字表記（日本語ページ用。姓を大文字で先に書く） */
  romanizedName?: string;
  /** 英語ページ用の氏名（名・姓の順。姓を大文字で書く） */
  nameEn?: string;
  /** チーム内での役職・担当 */
  role?: string;
  /** チーム内での役職・担当（英語） */
  roleEn?: string;
  /** 所属 */
  affiliation?: string;
  /** 所属（英語） */
  affiliationEn?: string;
  /** 短い紹介文 */
  bio?: string;
  /** 短い紹介文（英語） */
  bioEn?: string;
  /** 宣材写真（未設定時は画像枠を表示しない） */
  photo?: {
    image: ImageMetadata;
    alt: string;
    altEn?: string;
  };
}

export const members: Member[] = [
  {
    name: '大塚修平',
    romanizedName: 'OTSUKA Shuhei',
    nameEn: 'Shuhei OTSUKA',
    role: 'アルギネーター代表',
    roleEn: 'Team Leader',
    affiliation: '東京農工大学 工学部 化学物理工学科',
    affiliationEn:
      'Department of Applied Physics and Chemical Engineering, Faculty of Engineering, Tokyo University of Agriculture and Technology',
  },
  {
    name: '柳下未禮',
    romanizedName: 'YAGISHITA Mirai',
    nameEn: 'Mirai YAGISHITA',
    affiliation: '東京農工大学 工学部 生命工学科',
    affiliationEn:
      'Department of Biotechnology and Life Science, Faculty of Engineering, Tokyo University of Agriculture and Technology',
  },
  {
    name: '小川翔也',
    romanizedName: 'OGAWA Shoya',
    nameEn: 'Shoya OGAWA',
    affiliation: '東京農工大学 工学部 化学物理工学科',
    affiliationEn:
      'Department of Applied Physics and Chemical Engineering, Faculty of Engineering, Tokyo University of Agriculture and Technology',
  },
];
