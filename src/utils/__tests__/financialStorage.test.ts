const loadStorage = () => import('../storage/financialStorage');

beforeEach(() => {
  jest.resetModules();
  const values = new Map<string, string>();
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: (key: string) => values.get(key) ?? null,
      setItem: (key: string, value: string) => values.set(key, value),
      removeItem: (key: string) => values.delete(key),
    },
  });
});

afterEach(() => { Reflect.deleteProperty(globalThis, 'localStorage'); });

test('初回は一時利用。再読み込みで結果が消える', async () => {
  const { financialStorage } = await loadStorage();
  financialStorage.setItem('dividend_data', 'temporary');
  expect(financialStorage.getItem('dividend_data')).toBe('temporary');
  expect(localStorage.getItem('dividend_data')).toBeNull();
  jest.resetModules();
  expect((await loadStorage()).financialStorage.getItem('dividend_data')).toBeNull();
});

test('旧版のデータは復元し、保存をオフにした間は読み書きしない', async () => {
  localStorage.setItem('gainloss_data', 'old');
  const storage = await loadStorage();
  expect(storage.financialStorage.getItem('gainloss_data')).toBe('old');
  storage.changeSaving(false);
  jest.resetModules();
  const next = await loadStorage();
  expect(next.financialStorage.getItem('gainloss_data')).toBeNull();
  next.financialStorage.setItem('gainloss_data', 'new');
  expect(localStorage.getItem('gainloss_data')).toBe('old');
  next.changeSaving(true);
  jest.resetModules();
  expect((await loadStorage()).financialStorage.getItem('gainloss_data')).toBe('old');
});

test('一括削除は保存分と一時データに限定し、ライセンスと保存設定を維持する', async () => {
  const { financialStorage, clearFinancialData, modeKey } = await loadStorage();
  localStorage.setItem(modeKey, 'no');
  localStorage.setItem('gumroad_license_token', 'keep');
  const keys = ['dividend_data', 'dividend_data_isDemoData', 'gainloss_data', 'gainloss_data_isDemoData',
    'portfolio-beta-input', 'portfolio-beta-summary', 'firstrade_portfolio_holdings',
    'simulator_gainloss_input', 'simulator-summary', 'stockPrices'] as const;
  for (const key of keys) {
    localStorage.setItem(key, 'old');
    financialStorage.setItem(key, 'temporary');
  }
  clearFinancialData();
  for (const key of keys) {
    expect(localStorage.getItem(key)).toBeNull();
    expect(financialStorage.getItem(key)).toBeNull();
  }
  expect(localStorage.getItem('gumroad_license_token')).toBe('keep');
  expect(localStorage.getItem(modeKey)).toBe('no');
});
