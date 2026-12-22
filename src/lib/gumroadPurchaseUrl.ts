/** 割引コードは商品パスの末尾、紹介用のクエリやフラグメントの前に付ける。 */
export function gumroadPurchaseUrl(productUrl: string, discountCode: string): string {
  const code = discountCode.trim();
  if (!URL.canParse(productUrl) || !productUrl.startsWith('https://')) return '';
  if (!code) return productUrl;
  if (code === '.' || code === '..') return '';
  const url = new URL(productUrl);
  url.pathname = url.pathname.replace(/\/+$/, '') + '/' + encodeURIComponent(code);
  return url.href;
}
