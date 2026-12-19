import type { Language } from './translations';
import type { Plan } from './design-modes';
import { canUseToday, type TodayFeature } from './plans';

export type ShareSection = { id: string; title: string; text: string; feature?: TodayFeature; locked?: boolean; image?: string | undefined };
export const APP_SHARE_URL = 'https://agolmen-compass.com';
type ShareUi = { scopeAll: string; scopeSelect: string; saveImage: string; sns: string; copyLink: string; linkCopied: string; copyText: string; textCopied: string; shareFallback: string; locked: string; snsNote: string; select: string; all: string; text: string; copy: string; copied: string; empty: string; daily: string; app: string; tagline: string; previous: string; next: string };
export const shareUi: Record<Language, ShareUi> = {
  ja: { scopeAll: '全項目まとめてシェア', scopeSelect: '選択してシェア', saveImage: '画面保存', sns: 'SNSシェア', copyLink: 'シェアリンクをコピー', linkCopied: 'リンクをコピーしました', copyText: '診断テキストをコピー', textCopied: '診断テキストをコピーしました', shareFallback: '画像を保存し、診断テキストをコピーしました。各アプリで画像を選び、文章を貼り付けてください。', locked: '現在のプランでは未解放', snsNote: '端末の共有画面で、診断カードの画像と文章を渡します。未対応の端末では画像を保存し、文章をコピーします。', select: 'シェアする内容', all: 'すべて選択', text: '全文を保存', copy: '文章をコピー', copied: '文章をコピーしました', empty: 'シェアする項目を選んでください', daily: '今日の占いをシェア', app: 'アプリ紹介', tagline: '自分を知り、今日を整える。', previous: '前のカード', next: '次のカード' },
  en: { scopeAll: 'Share everything', scopeSelect: 'Choose items', saveImage: 'Save image', sns: 'Share to social', copyLink: 'Copy share link', linkCopied: 'Link copied', copyText: 'Copy reading text', textCopied: 'Reading text copied', shareFallback: 'Image saved and reading text copied. Pick the image and paste the text in your app.', locked: 'Not unlocked on your plan', snsNote: 'Your device share sheet receives the card image and text. If unsupported, the image is saved and the text is copied.', select: 'Content to share', all: 'Select all', text: 'Save full text', copy: 'Copy text', copied: 'Text copied', empty: 'Select content to share', daily: "Share today's guide", app: 'Introduce the app', tagline: 'Know yourself, shape today.', previous: 'Previous card', next: 'Next card' },
  'zh-CN': { scopeAll: '全部一起分享', scopeSelect: '选择后分享', saveImage: '保存图片', sns: '社交分享', copyLink: '复制分享链接', linkCopied: '链接已复制', copyText: '复制诊断文字', textCopied: '已复制诊断文字', shareFallback: '已保存图片并复制诊断文字。请在各应用中选择图片并粘贴文字。', locked: '当前方案未解锁', snsNote: '设备分享菜单会收到诊断卡图片与文字；不支持时将保存图片并复制文字。', select: '分享内容', all: '全选', text: '保存全文', copy: '复制文字', copied: '文字已复制', empty: '请选择分享项目', daily: '分享今日运势', app: '介绍应用', tagline: '认识自己，调整今天。', previous: '上一张', next: '下一张' },
  'zh-TW': { scopeAll: '全部一起分享', scopeSelect: '選擇後分享', saveImage: '儲存圖片', sns: '社群分享', copyLink: '複製分享連結', linkCopied: '連結已複製', copyText: '複製診斷文字', textCopied: '已複製診斷文字', shareFallback: '已儲存圖片並複製診斷文字。請在各應用程式中選擇圖片並貼上文字。', locked: '目前方案未解鎖', snsNote: '裝置分享選單會收到診斷卡圖片與文字；不支援時將儲存圖片並複製文字。', select: '分享內容', all: '全選', text: '儲存全文', copy: '複製文字', copied: '文字已複製', empty: '請選擇分享項目', daily: '分享今日運勢', app: '介紹應用程式', tagline: '認識自己，調整今天。', previous: '上一張', next: '下一張' },
  ko: { scopeAll: '전체 한꺼번에 공유', scopeSelect: '선택해서 공유', saveImage: '이미지 저장', sns: 'SNS 공유', copyLink: '공유 링크 복사', linkCopied: '링크를 복사했습니다', copyText: '진단 텍스트 복사', textCopied: '진단 텍스트를 복사했습니다', shareFallback: '이미지를 저장하고 진단 텍스트를 복사했습니다. 각 앱에서 이미지를 선택하고 글을 붙여 넣어 주세요.', locked: '현재 플랜에서 미해제', snsNote: '기기 공유 메뉴로 진단 카드 이미지와 글을 전달합니다. 지원되지 않으면 이미지를 저장하고 글을 복사합니다.', select: '공유할 내용', all: '전체 선택', text: '전체 글 저장', copy: '글 복사', copied: '복사했습니다', empty: '공유할 항목을 선택하세요', daily: '오늘의 운세 공유', app: '앱 소개', tagline: '나를 알고 오늘을 정돈하다.', previous: '이전 카드', next: '다음 카드' },
  es: { scopeAll: 'Compartir todo', scopeSelect: 'Elegir elementos', saveImage: 'Guardar imagen', sns: 'Redes sociales', copyLink: 'Copiar enlace', linkCopied: 'Enlace copiado', copyText: 'Copiar texto de la lectura', textCopied: 'Texto de la lectura copiado', shareFallback: 'Imagen guardada y texto copiado. Elige la imagen y pega el texto en tu aplicación.', locked: 'No disponible en tu plan', snsNote: 'El menú de compartir recibe la imagen y el texto de la tarjeta. Si no es compatible, se guarda la imagen y se copia el texto.', select: 'Contenido para compartir', all: 'Seleccionar todo', text: 'Guardar texto completo', copy: 'Copiar texto', copied: 'Texto copiado', empty: 'Selecciona contenido', daily: 'Compartir la guía de hoy', app: 'Presentar la aplicación', tagline: 'Conócete y orienta tu día.', previous: 'Tarjeta anterior', next: 'Tarjeta siguiente' },
  fr: { scopeAll: 'Tout partager', scopeSelect: 'Choisir les éléments', saveImage: 'Enregistrer l’image', sns: 'Réseaux sociaux', copyLink: 'Copier le lien', linkCopied: 'Lien copié', copyText: 'Copier le texte de la lecture', textCopied: 'Texte de la lecture copié', shareFallback: 'Image enregistrée et texte copié. Choisissez l’image et collez le texte dans votre application.', locked: 'Non débloqué avec votre offre', snsNote: 'Le menu de partage reçoit l’image et le texte de la carte. Sinon, l’image est enregistrée et le texte est copié.', select: 'Contenu à partager', all: 'Tout sélectionner', text: 'Enregistrer le texte intégral', copy: 'Copier le texte', copied: 'Texte copié', empty: 'Sélectionnez du contenu', daily: 'Partager le guide du jour', app: 'Présenter l’application', tagline: 'Se connaître et orienter sa journée.', previous: 'Carte précédente', next: 'Carte suivante' },
};

export function unlockedShareSections(plan: Plan, sections: ShareSection[]): ShareSection[] {
  const features: TodayFeature[] = ['decision', 'starPath', 'dailyLucky', 'direction', 'helio', 'shopping', 'health', 'monthlyLucky', 'directionExtended', 'relations', 'biorhythm365', 'familyRoadmap'];
  return sections.filter(s => s.text.trim() && (s.id === 'message' || (features.includes((s.feature ?? s.id) as TodayFeature) && canUseToday(plan, (s.feature ?? s.id) as TodayFeature))));
}

export function privateShareText(text: string, names: string[], includeName: boolean): string {
  if (includeName) return text;
  return [...new Set(names)].filter(Boolean).sort((a, b) => b.length - a.length).reduce((result, name, i) => result.split(name).join(`(${i + 1})`), text);
}

export function shareText(data: { title: string; names: string[]; lines: string[]; caution?: string | undefined; url?: string; sections?: ShareSection[] }, selected?: string[], includeName = false): string {
  const content = data.sections ? data.sections.filter(s => !selected || selected.includes(s.id)).map(s => `${s.title}\n${s.text}`) : data.lines;
  return privateShareText([data.title, ...(includeName ? data.names : []), ...content, data.caution, data.url].filter(Boolean).join('\n\n'), data.names, includeName);
}

/** Read all already-rendered details, including collapsed panels, without opening them or generating readings. */
export function readingElementText(element: Element): string {
  const clone = element.cloneNode(true) as Element;
  clone.querySelectorAll('.feature-notify, button, svg, [data-share-exclude], [data-locked="true"], [aria-hidden="true"], [role="status"]').forEach(node => node.remove());
  const walk = (node: Node): string => {
    if (node.nodeType === 3) return node.textContent ?? '';
    const content = Array.from(node.childNodes).map(walk).join('');
    return node instanceof Element && /^(P|DIV|LI|H[1-6]|SUMMARY|SECTION|ARTICLE|BR|DT|DD)$/.test(node.tagName) ? `\n${content}\n` : content;
  };
  return walk(clone).replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

/** Remove system/plan chrome (browsing ranges, plan names, upgrade prompts) so only reading content is shared. */
const SYSTEM_LINE = /閲覧できる期間|Browsing range|(無料|スタンダード|VIP|ファミリー|ファミリープレミアム|Free|Standard|Family|Premium)(会員|プラン)|(Standard|VIP|Family)\+|以上でお楽しみ|or higher|プランを見る|View plans|サンプルを見る|現在のプラン|Current plan|どなたでも閲覧/;
export function stripSystemLines(text: string): string {
  return text.split('\n').filter(line => !SYSTEM_LINE.test(line)).join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/** Every share surface offers its content as selectable items: explicit sections, else one item per line or paragraph. */
export function shareSectionsOf(data: { lines: string[]; sections?: ShareSection[] | undefined }): ShareSection[] {
  if (data.sections) return data.sections;
  const parts = data.lines.length > 1 ? data.lines : (data.lines[0] ?? '').split(/\n{2,}/);
  return parts.map(t => t.trim()).filter(Boolean).map((text, i) => ({ id: `item-${i}`, title: '', text }));
}

/** Add locked placeholders for gated items the plan cannot share; they render disabled. */
export function withLockedSections(unlocked: ShareSection[], gated: { id: string; title: string; open: boolean }[]): ShareSection[] {
  const ids = new Set(unlocked.map(s => s.feature ?? s.id));
  return [...unlocked, ...gated.filter(g => !g.open && !ids.has(g.id)).map(g => ({ id: g.id, title: g.title, text: '', locked: true }))];
}

/** Pack whole wrapped blocks onto pages; short blocks share a page, only oversize blocks split. Nothing is dropped. */
export function packShareLines(blocks: string[][], perPage: number): string[][] {
  const pages: string[][] = [];
  let page: string[] = [];
  for (const block of blocks.filter(b => b.length)) {
    const need = (page.length ? 1 : 0) + block.length;
    if (page.length && page.length + need > perPage) { pages.push(page); page = []; }
    const rest = [...(page.length ? [''] : []), ...block];
    for (const line of rest) {
      if (page.length >= perPage) { pages.push(page); page = []; if (line === '') continue; }
      page.push(line);
    }
  }
  if (page.length) pages.push(page);
  return pages.length ? pages : [[]];
}

export type SnsTarget = 'instagram' | 'tiktok' | 'x' | 'line';
/** Text-only intents for devices without file sharing: the reading summary, never the landing-page URL. */
export function snsIntentUrl(target: 'x' | 'line', text: string): string {
  return target === 'x' ? `https://x.com/intent/post?text=${encodeURIComponent(text)}` : `https://line.me/R/share?text=${encodeURIComponent(text)}`;
}

const clip = (text: string, max: number) => { const chars = Array.from(text); return chars.length > max ? `${chars.slice(0, max - 1).join('')}…` : text; };
/** Summary passed beside the card image: already displayed prose only, no URL, names hidden unless opted in, locked items excluded. */
export function shareSummaryText(data: { title: string; names: string[] }, picked: ShareSection[], includeName: boolean, hashtags: string, max = 400): string {
  const body = picked.filter(s => !s.locked && s.text.trim()).map(s => (s.title ? `${s.title}：${s.text}` : s.text).replace(/\s+/g, ' ').trim()).join(' ');
  return [privateShareText(clip([data.title, body].filter(Boolean).join('\n'), max), data.names, includeName), hashtags].filter(Boolean).join('\n');
}
/** Full text of the chosen, unlocked items for the copy button. */
export function shareCopyText(data: { title: string; names: string[] }, picked: ShareSection[], includeName: boolean): string {
  return privateShareText([data.title, ...picked.filter(s => !s.locked && s.text.trim()).map(s => (s.title ? `${s.title}\n${s.text}` : s.text))].join('\n\n'), data.names, includeName);
}

type ShareNavigator = { canShare?: (data: { files?: File[]; text?: string }) => boolean; share?: (data: { files?: File[]; text?: string; title?: string }) => Promise<void> };
export type ShareOutcome = 'all' | 'one' | 'aborted' | 'unsupported';
/** Device share sheet with image files first: every page, then the displayed page, else the caller saves and copies. Never passes a URL. */
export async function shareCardFiles(nav: ShareNavigator, files: File[], current: number, text: string): Promise<ShareOutcome> {
  if (!nav.share || !nav.canShare || !files.length) return 'unsupported';
  const one = files[current] ?? files[0]!;
  const attempts: { files: File[]; outcome: ShareOutcome }[] = [...(files.length > 1 ? [{ files, outcome: 'all' as const }] : []), { files: [one], outcome: files.length > 1 ? 'one' : 'all' }];
  for (const attempt of attempts) {
    let ok = false;
    try { ok = nav.canShare({ files: attempt.files }); } catch { ok = false; }
    if (!ok) continue;
    try { await nav.share({ files: attempt.files, text }); return attempt.outcome; }
    catch (error) { if (error instanceof Error && error.name === 'AbortError') return 'aborted'; }
  }
  return 'unsupported';
}
