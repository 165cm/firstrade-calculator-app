'use client';

import { ArrowRight, FileSpreadsheet, Laptop, ChartColumn, ShieldCheck } from 'lucide-react';
import { ProductPreview } from './ProductPreview';
import { RateCommunication } from './RateCommunication';
import { TechnicalDataFlow } from './TechnicalDataFlow';
import Link from 'next/link';
import { useState } from 'react';

const steps = [
  { icon: FileSpreadsheet, basic: ['CSVを選ぶ', 'Firstradeからダウンロードした明細を、今お使いのブラウザで開きます。'] },
  { icon: Laptop, basic: ['円に換算する', 'ブラウザが為替レート表から取引日の値を探し、1件ずつ円に換算します。'] },
  { icon: ChartColumn, basic: ['結果を見る', '合計やグラフを表示します。次回も見たい場合は、このブラウザに保存できます。'] },
];

export function DataFlow() {
  const [active, setActive] = useState(0);
  return (
    <div className="mx-auto mb-6 max-w-5xl rounded-2xl border border-teal-300/25 bg-gradient-to-br from-teal-400/5 to-brand-500/5 px-5 py-7 sm:p-8">
      <h3 className="flex items-center justify-center gap-2 text-center text-xl font-bold text-white">
        <ShieldCheck className="shrink-0 text-accent-teal" />CSVの読み込みから集計まで、ブラウザ内で完結
      </h3>
      <p className="mt-2 text-center text-sm leading-relaxed text-slate-200">配当金・売却損益の計算に、取引明細をFirstScopeへ送る必要はありません。</p>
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
        {active === 1 ? <TechnicalDataFlow /> : (
          <div>
            <ProductPreview diagram src="/images/lp/data-flow-2025.webp" title="2025年1〜12月の集計例" />
            <div className="md:sr-only">
              <p className="mb-4 text-center text-sm font-bold text-accent-teal">この3つの作業はすべてブラウザ内</p>
              <ol className="grid gap-10 md:grid-cols-3">
                {steps.map(({ icon: Icon, basic }, i) => {
                  const [title, detail] = basic;
                  return <li key={i} className="relative flex items-start gap-3 md:block md:text-center">
                    <Icon size={32} className="shrink-0 text-accent-teal md:mx-auto md:mb-3" />
                    <div><h4 className="font-bold text-white">{title}</h4><p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p></div>
                    {i < 2 && <ArrowRight aria-hidden className="absolute -bottom-8 left-1/2 rotate-90 text-accent-teal md:-right-8 md:left-auto md:top-5 md:rotate-0" />}
                  </li>;
                })}
              </ol>
              <RateCommunication />
            </div>
          </div>
        )}
        <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300">
          {active === 0 && 'このほか、サイトの利用状況の集計、株価の自動取得、AI相談、購入・ライセンス認証でも通信します。詳しい送信先は「開発者向け（詳細）」で確認できます。'}
          {' '}<Link href="/privacy" className="text-accent-teal underline underline-offset-4">データの取り扱い</Link>
        </p>
      </div>
    </div>
  );
}
