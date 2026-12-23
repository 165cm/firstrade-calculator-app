'use client';

import { useEffect, useState } from 'react';
import { changeSaving, clearFinancialData, savesFinancialData } from '@/utils/storage/financialStorage';

export function StorageControls() {
  const [saving, setSaving] = useState<boolean>();
  useEffect(() => setSaving(savesFinancialData()), []);

  function update(clear: boolean) {
    const message = clear
      ? 'このブラウザの配当金・売却損益・株価・ポートフォリオ・シミュレーターの入力と結果をすべて削除します。ライセンスと元のCSVは残ります。削除しますか？'
      : saving
        ? '全機能で今後の入力・結果を保存しません。以前の保存分は残り、保存を再開すると再表示されます。設定を変更しますか？'
        : '全機能で今後の入力・結果をこのブラウザに保存します。現在の一時データは消えます。設定を変更しますか？';
    if (!window.confirm(message + '\n開いているFirstScopeの画面を再読み込みします。')) return;
    try {
      if (clear) clearFinancialData();
      else changeSaving(!saving);
      window.location.reload();
    } catch {
      window.alert('ブラウザの保存領域にアクセスできません。操作を完了できませんでした。');
    }
  }

  return (
    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
      <label className="flex items-center gap-1.5">
        <input type="checkbox" checked={saving ?? false} disabled={saving === undefined}
          onChange={() => update(false)} />
        入力・計算結果をこのブラウザに保存
      </label>
      {saving === false && <span>保存しない場合、再読み込みやタブを閉じると一時データは消えます。</span>}
      <button type="button" className="underline underline-offset-2" onClick={() => update(true)}>
        全機能の金融データを削除
      </button>
    </div>
  );
}
