// 金額などの表示用フォーマット
export function man(yen: number | null | undefined): string {
  if (yen == null) return '—';
  const m = Math.round(yen / 10000);
  if (m >= 10000) {
    const oku = Math.floor(m / 10000);
    const rest = m % 10000;
    return rest ? `${oku}億${rest.toLocaleString('ja-JP')}万円` : `${oku}億円`;
  }
  return `${m.toLocaleString('ja-JP')}万円`;
}

export const unitMan = (yen: number | null | undefined) =>
  yen == null ? '—' : `${(yen / 10000).toFixed(1)}万円/㎡`;

export const tsuboMan = (yen: number | null | undefined) =>
  yen == null ? '—' : `${Math.round((yen * 3.30579) / 10000).toLocaleString('ja-JP')}万円/坪`;

export function pct(r: number | null | undefined): string {
  if (r == null) return '—';
  const v = (r * 100).toFixed(1);
  return r > 0 ? `+${v}%` : `${v}%`;
}

export const period = (year: number, quarter: number) => `${year}年${(quarter - 1) * 3 + 1}〜${quarter * 3}月`;

/**
 * 見出しを折り返し用に区切る。先頭（地名など）はそのまま、【2025年】以降は「・」の後ろでだけ区切る。
 * 例：「渋谷区の中古マンション相場【2025年】間取り別・築年数別の価格」
 *   → ['渋谷区の中古マンション相場', '【2025年】', '間取り別・', '築年数別の価格']
 * 2つ目以降をひとかたまり（nobr）で表示し、「2025」と「年】」の間などで折り返さないようにする。
 */
export const titleChunks = (title: string): string[] => {
  const [head, ...rest] = title.split(/(【.+?】)/);
  return [head, ...rest.flatMap((t) => t.split(/(?<=・)/)).filter(Boolean)];
};
