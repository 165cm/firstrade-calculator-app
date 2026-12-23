import { ArrowLeft, ArrowRight, Globe } from 'lucide-react';

export function RateCommunication() {
  return (
    <div className="my-4 rounded-xl border border-dashed border-sky-300/70 bg-sky-400/5 p-4 text-left text-sm text-sky-100">
      <p className="flex items-center gap-2 font-bold text-sky-200">
        <Globe aria-hidden size={18} className="shrink-0" />ここで通信｜必要な為替レートが手元にないとき
      </p>
      <div className="my-3 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2">
        <span className="flex items-center gap-1 font-semibold">送信 <ArrowRight aria-hidden size={17} /></span>
        <span>2025年1〜12月を集計する場合、ブラウザは必要な期間を3か月ずつ指定してFirstScopeにレート表を求めます。</span>
        <span className="flex items-center gap-1 font-semibold">受信 <ArrowLeft aria-hidden size={17} /></span>
        <span>1〜3月、4〜6月、7〜9月、10〜12月のうち、指定した期間の日別レート表が届きます。</span>
      </div>
      <p className="border-t border-sky-300/20 pt-3 leading-relaxed text-white">
        指定するのは年と3か月ごとの期間です。<strong>CSV、個別の取引日、銘柄、金額は送りません。</strong>
      </p>
    </div>
  );
}
