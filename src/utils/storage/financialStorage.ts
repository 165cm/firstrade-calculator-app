// 金融データだけを扱う。ライセンスや他の設定には触れない。
const keys = [
  'dividend_data', 'dividend_data_isDemoData', 'gainloss_data', 'gainloss_data_isDemoData',
  'portfolio-beta-input', 'portfolio-beta-summary', 'firstrade_portfolio_holdings',
  'simulator_gainloss_input', 'simulator-summary', 'stockPrices',
] as const;
type FinancialKey = typeof keys[number];
export const modeKey = 'firstscope-save-financial-data';
export const clearKey = 'firstscope-clear-financial-data';
const temporary = new Map<FinancialKey, string>();
let persistent: boolean | undefined;

export function savesFinancialData() {
  if (persistent === undefined) {
    try {
      const mode = localStorage.getItem(modeKey);
      // 旧版の利用者は、既存データがあれば従来の保存設定を引き継ぐ。
      persistent = mode === null ? keys.some(key => localStorage.getItem(key) !== null) : mode === 'yes';
    } catch {
      persistent = false;
    }
  }
  return persistent;
}

export const financialStorage = {
  getItem(key: FinancialKey) {
    return savesFinancialData() ? localStorage.getItem(key) : temporary.get(key) ?? null;
  },
  setItem(key: FinancialKey, value: string) {
    if (savesFinancialData()) localStorage.setItem(key, value);
    else temporary.set(key, value);
  },
  removeItem(key: FinancialKey) {
    if (savesFinancialData()) localStorage.removeItem(key);
    else temporary.delete(key);
  },
};

// モード切替時は画面を再読み込みし、一時データを永続領域にコピーしない。
export function changeSaving(save: boolean) {
  localStorage.setItem(modeKey, save ? 'yes' : 'no');
}

export function clearFinancialData() {
  temporary.clear();
  for (const key of keys) localStorage.removeItem(key);
  localStorage.setItem(clearKey, String(Date.now()));
}
