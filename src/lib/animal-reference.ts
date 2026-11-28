// Public title/number cross-check: Marisol 動物キャラナビ (弦本將裕), TJF 34_furoku.pdf.
// Category names are references, not licensed psychological testing or proven personality.
export const animalTitles = [
  '長距離ランナーのチータ','社交家のたぬき','落ち着きのない猿','フットワークの軽い子守熊','面倒見のいい黒ひょう','愛情あふれる虎','全力疾走するチータ','磨き上げられたたぬき','大きな志をもった猿','母性豊かな子守熊',
  '正直なこじか','人気者のゾウ','ネアカの狼','協調性のないひつじ','どっしりとした猿','コアラのなかの子守熊','強い意志をもったこじか','デリケートなゾウ','放浪の狼','物静かなひつじ',
  '落ち着きのあるペガサス','強靭な翼をもつペガサス','無邪気なひつじ','クリエイティブな狼','穏やかな狼','粘り強いひつじ','波乱に満ちたペガサス','優雅なペガサス','チャレンジ精神の旺盛なひつじ','順応性のある狼',
  'リーダーとなるゾウ','しっかり者のこじか','活動的な子守熊','気分屋の猿','頼られると嬉しいひつじ','好感のもたれる狼','まっしぐらに突き進むゾウ','華やかなこじか','夢とロマンの子守熊','尽くす猿',
  '大器晩成のたぬき','足腰の強いチータ','動きまわる虎','情熱的な黒ひょう','サービス精神旺盛な子守熊','守りの猿','人間味あふれるたぬき','品格のあるチータ','ゆったりとした悠然の虎','落ち込みの激しい黒ひょう',
  '我が道を行くライオン','統率力のあるライオン','感情豊かな黒ひょう','楽天的な虎','パワフルな虎','気どらない黒ひょう','感情的なライオン','傷つきやすいライオン','束縛を嫌う黒ひょう','慈悲深い虎',
] as const;
export const animalCharacter = (number: number) => animalTitles[number-1] ?? null;
// Publisher educational tables: sec.charanavi.jp/charasma/kouza/{kankei,mokuhyou,mirai}_page.php.
export function animalAxes(family: string) {
  const earth = ['狼','猿','虎','コアラ'];
  const moon = ['こじか','黒ひょう','たぬき','ひつじ'];
  return {group: earth.includes(family) ? 'EARTH' : moon.includes(family) ? 'MOON' : 'SUN',
    moonSubgroup: ['こじか','たぬき'].includes(family) ? '新月' : ['黒ひょう','ひつじ'].includes(family) ? '満月' : null,
    behaviorAxis: [...earth,'黒ひょう','ひつじ'].includes(family) ? '目標指向型' : '状況対応型',
    timeAxis: ['狼','こじか','猿','チータ','黒ひょう','ペガサス'].includes(family) ? '未来展望型' : '過去回想型'};
}