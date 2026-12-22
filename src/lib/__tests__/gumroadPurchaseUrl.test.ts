import { gumroadPurchaseUrl } from '../gumroadPurchaseUrl';

const product = 'https://example.gumroad.com/l/test2026';
test('コードなしなら元の商品ページを使用する', () => {
  expect(gumroadPurchaseUrl(product, '  ')).toBe(product);
  expect(gumroadPurchaseUrl('', 'TEST')).toBe('');
});
test('割引コードの前後の空白を除き、商品パスに一度だけ追加する', () => {
  expect(gumroadPurchaseUrl(product + '/', ' Test50 ')).toBe(product + '/Test50');
  expect(gumroadPurchaseUrl(product + '?wanted=true#buy', 'A/B?')).toBe(product + '/A%2FB%3F?wanted=true#buy');
});
test('親パスに移動するコードは無効にする', () => {
  expect(gumroadPurchaseUrl(product, '..')).toBe('');
});
