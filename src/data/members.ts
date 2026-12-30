import type { ImageMetadata } from 'astro';

export interface Member {
  /** 氏名 */
  name: string;
  /** ローマ字表記 */
  romanizedName?: string;
  /** チーム内での役職・担当 */
  role?: string;
  /** 所属 */
  affiliation?: string;
  /** 短い紹介文 */
  bio?: string;
  /** 宣材写真（未設定時は画像枠を表示しない） */
  photo?: {
    image: ImageMetadata;
    alt: string;
  };
}

export const members: Member[] = [
  {
    name: '大塚修平',
    romanizedName: 'OTSUKA Shuhei',
    role: 'アルギネーター代表',
    affiliation: '東京農工大学 工学部 化学物理工学科',
  },
  {
    name: '柳下未禮',
    romanizedName: 'YAGISHITA Mirai',
    affiliation: '東京農工大学 工学部 生命工学科',
  },
  {
    name: '小川翔也',
    romanizedName: 'OGAWA Shoya',
    affiliation: '東京農工大学 工学部 化学物理工学科',
  },
];
