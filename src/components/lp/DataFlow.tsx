'use client';

import { ArrowRight, FileSpreadsheet, Laptop, ChartColumn, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const steps = [
  { icon: FileSpreadsheet, basic: ['CSVを選ぶ', 'Firstradeから取得した明細を、この端末で開きます。'], tech: ['ファイルの読み込み', '選択したCSVをブラウザ上でPapa Parseが解析します。ファイルの送信はありません。'] },
  { icon: Laptop, basic: ['円に換算する', '為替レートを取り込み、明細ごとの計算は端末内で行います。'], tech: ['レート取得・計算', '対象年・四半期のレートをJSONで取得。金額や銘柄をリクエストに含めず、端末内で集計します。'] },
  { icon: ChartColumn, basic: ['結果を見る', '保存するかは自分で選べます。保存した結果はあとから削除できます。'], tech: ['表示・保存', '一時利用はメモリ内で保持。保存オンの場合はlocalStorageに記録し、旧版の保存分も復元します。'] },
];

export function DataFlow() {
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto mb-6 max-w-5xl rounded-2xl border border-teal-300/25 bg-gradient-to-br from-teal-400/5 to-brand-500/5 px-5 py-7 sm:p-8">
      <h3 className="flex items-center justify-center gap-2 text-center text-xl font-bold text-white">
        <ShieldCheck className="shrink-0 text-accent-teal" />取引明細はお使いの端末で集計
      </h3>
      <div role="tablist" aria-label="データ処理の説明" className="mx-auto my-6 flex w-fit rounded-xl bg-navy-900 p-1">
        {['初心者向け（概要）','開発者向け（詳細）'].map((label, i) => (
          <button key={label} id={`flow-tab-${i}`} role="tab" aria-controls="flow-panel" aria-selected={active === i} tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)} onKeyDown={e => {
              if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
              e.preventDefault();
              const next = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i;
              setActive(next);
              document.getElementById(`flow-tab-${next}`)?.focus();
            }}
            className={`rounded-lg px-2 py-2 text-xs font-bold sm:px-6 sm:text-sm ${active === i ? 'bg-accent-teal text-navy-900' : 'text-slate-300'}`}>{label}</button>
        ))}
      </div>
      <div role="tabpanel" id="flow-panel" aria-labelledby={`flow-tab-${active}`} tabIndex={0}>
        <ol className="grid gap-10 md:grid-cols-3">
          {steps.map(({ icon: Icon, basic, tech }, i) => {
            const [title, detail] = active ? tech : basic;
            return <li key={i} className="relative flex items-start gap-3 md:block md:text-center">
              <Icon size={32} className="shrink-0 text-accent-teal md:mx-auto md:mb-3" />
              <div><h4 className="font-bold text-white">{title}</h4><p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p></div>
              {i < 2 && <ArrowRight aria-hidden className="absolute -bottom-8 left-1/2 rotate-90 text-accent-teal md:-right-8 md:left-auto md:top-5 md:rotate-0" />}
            </li>;
          })}
        </ol>
        <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
          {active ? '通信先と送信内容：本番のGA4にはページ閲覧や操作イベント、株価の自動取得時にはFirstScopeに銘柄コード、AI相談をオンにした場合はGeminiにその間の質問と履歴を送信します。認証時はサーバー経由でGumroadにキーを照会します。' : '為替レートの取得やアクセス解析などには通信を使います。保存をオフにしても以前の保存分は残ります。不要な場合は「全機能の金融データを削除」をお使いください。'}
          {' '}<Link href="/privacy" className="text-accent-teal underline underline-offset-4">データの取り扱い</Link>
        </p>
      </div>
    </div>
  );
}
