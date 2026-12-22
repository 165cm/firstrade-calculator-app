import { ArrowDown, ArrowRight, FileSpreadsheet, Globe, Monitor } from 'lucide-react';
import { RateCommunication } from './RateCommunication';
import type { ReactNode } from 'react';

function Down() {
  return <ArrowDown aria-hidden className="mx-auto my-1 h-5 text-accent-teal" />;
}

function Node({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-xl border border-white/10 bg-navy-900/70 p-4">
      <h5 className="font-semibold text-white">{title}</h5>
      <div className="mt-1 text-sm leading-relaxed text-slate-300">{children}</div>
    </div>
  );
}

// 両端の縦線は各列の中央。狭い画面では分岐全体を左の線でまとめる。
function Branch({ children }: { children: ReactNode }) {
  return (
    <div className="relative my-3 grid gap-3 border-l border-teal-300/50 pl-3 md:mx-0 md:my-0 md:grid-cols-2 md:border-0 md:px-0 md:py-5">
      <span aria-hidden className="absolute inset-x-1/4 top-0 hidden h-5 rounded-t-lg border-x border-t border-teal-300/60 md:block" />
      {children}
      <span aria-hidden className="absolute inset-x-1/4 bottom-0 hidden h-5 rounded-b-lg border-x border-b border-teal-300/60 md:block" />
    </div>
  );
}

const communications = [
  ['公開サイトの利用時', '開いたページや操作の記録（集計完了など）', 'Google Analytics 4'],
  ['株価の自動取得時', '銘柄コード', 'FirstScope → Yahoo Finance'],
  ['AI相談をオンにして質問した時', 'オンにしてからの質問と会話の履歴', 'FirstScope → Google Gemini'],
  ['購入手続きのとき', '購入者が決済画面で入力した情報', 'Gumroad'],
  ['ライセンス認証時', 'ライセンスキー', 'FirstScope → Gumroad'],
];

export function TechnicalDataFlow() {
  return (
    <figure className="min-w-0 text-left [overflow-wrap:anywhere]">
      <figcaption className="mb-5 text-center text-sm leading-relaxed text-slate-300">
        緑の矢印に沿って、明細がどのように集計結果に変わるかをたどれます。
      </figcaption>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-200">
        <span className="flex items-center gap-2"><Monitor size={16} className="text-accent-teal" />ブラウザ内の処理</span>
        <span className="flex items-center gap-2"><Globe size={16} className="text-sky-300" />外部との通信（青い破線）</span>
      </div>
      <div className="mt-5 rounded-2xl border border-teal-300/40 p-3 sm:p-6">
        <h4 className="mb-4 flex items-center gap-2 font-bold text-accent-teal"><Monitor size={19} />お使いのブラウザ</h4>
        <div className="flex items-center justify-center gap-2 rounded-xl bg-teal-400/10 p-3 text-sm font-semibold text-white">
          <FileSpreadsheet aria-hidden className="shrink-0" size={20} />CSVを選ぶと、ブラウザがファイルを開きます
        </div>
        <Down />
        <Branch>
          <Node title="配当金明細 ｜ Tax Center">
            <code className="text-teal-200">1行ずつ、項目に分ける</code>
            <p>最初の行で各列の意味を確認し、空の行を飛ばします。銘柄・取引日・金額・取引の種類などを読み取り、金額を計算できる数字に変えます。</p>
          </Node>
          <Node title="売却損益 ｜ Gain/Loss">
            <code className="text-teal-200">計算に必要な行を取り出す</code>
            <p>表のタイトルや合計、口座番号の行を除きます。必要な列がそろっているか確認し、金額や売買の日付の書き方を統一します。</p>
          </Node>
        </Branch>
        <p className="mt-2 text-center text-xs leading-relaxed text-slate-300">読み込みに失敗すると画面にお知らせします。売買の日付を読み取れない行は集計に入りません。</p>
        <Down />
        <Node title="取引日の為替レートを探す">
          <p>まず、ブラウザがすでに読み込んだレート表を調べます。必要な日付の表があれば、そのまま計算に進みます。</p>
          <RateCommunication />
          <p className="font-semibold text-accent-teal">ここからは、再びブラウザ内で処理</p>
          <p className="mt-1">届いた表から当日のレートを探します。当日分がなければ過去の日付を優先し、必要に応じて前の期間の表も取り寄せます。過去の値がなければ同じ期間の後日の値を探し、取得できない場合はあらかじめ決めた値を使います。</p>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-sky-200 underline underline-offset-4">ブラウザで通信を確認する方法</summary>
            <p className="mt-2">Chromeの開発者ツールで「ネットワーク」を開き、CSVを選んで「.json」で絞り込みます。例えば2025年1〜12月の集計で、1年分の表をすべて取り寄せると、次の4つの通信が表示されます。</p>
            {[1, 2, 3, 4].map(quarter => (
              <code key={quarter} className="mt-2 block text-xs">GET /data/historical/2025/Q{quarter}.json</code>
            ))}
            <p className="mt-2">同じ表をすでに読み込んでいると、通信が表示されないことがあります。</p>
          </details>
        </Node>
        <Down />
        <Branch>
          <Node title="配当金・利子の円換算">
            <p className="mb-2 text-teal-200">ドル金額 × 取引日のレート</p>
            配当金と利子を分け、明細の説明欄に源泉徴収額の記載があれば読み取ります。月ごと、年ごとに合計します。
          </Node>
          <Node title="売却損益の円換算">
            <p className="mb-2 text-teal-200">売却額 × 売却日のレート − 取得費 × 取得日のレート</p>
            売った金額と買った金額をそれぞれ円に直し、差額を銘柄・月・年ごとに集計します。米国方式で出力するときは、買い戻しに伴う損失の調整額（Wash Sale）も反映します。
          </Node>
        </Branch>
        <div className="mt-3 rounded-xl border border-teal-300/30 bg-teal-400/5 p-4">
          <h5 className="text-sm font-semibold text-teal-200">配当金の1行を追う（2025年の入力例・一部の列を抜粋）</h5>
          <ol className="mt-3 grid gap-3 text-sm text-slate-200 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            <li>明細の1行<code className="mt-1 block text-xs text-white">2025-01-02, NKE, 5.34, DIVIDEND</code></li>
            <li aria-hidden><ArrowRight size={17} className="rotate-90 text-accent-teal md:rotate-0" /></li>
            <li>1月2日のレートを探す<code className="mt-1 block text-xs text-white">配当金 5.34ドル<br />1ドル 157円</code></li>
            <li aria-hidden><ArrowRight size={17} className="rotate-90 text-accent-teal md:rotate-0" /></li>
            <li>ブラウザで掛け算<code className="mt-1 block text-xs text-white">5.34 × 157 = 838.38</code></li>
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">1月2日を探すのはブラウザです。レート表の取り寄せ時に、NKEという銘柄や5.34ドルという金額は送りません。出力するCSVでは四捨五入して838円です。</p>
        </div>
        <Down />
        <div className="rounded-xl bg-teal-400/10 p-3 text-center font-semibold text-white">集計した明細と合計をブラウザに表示</div>
        <Down />
        <Branch>
          <Node title="保存オフ ｜ 今回だけ使う">
            開いているタブで一時的に覚えておきます。再読み込みやタブを閉じると消えます。以前に保存した分は残ります。
          </Node>
          <Node title="保存オン ｜ 次回も使う">
            集計した明細と結果をこのブラウザに保存し、次回開いたときに読み込みます。元のCSVファイル自体は保存しません。
          </Node>
        </Branch>
        <Down />
        <div className="grid gap-3 md:grid-cols-2">
          <Node title="CSV出力を選んだ場合">
            <code className="text-teal-200">ブラウザ内で新しいCSVを作成</code>
            <p>ライセンス認証後、またはデモ利用時に、集計結果をお使いの端末にダウンロードできます。</p>
          </Node>
          <Node title="全機能の金融データを削除した場合">
            一時データとこのブラウザの保存分を削除します。元のCSV、ダウンロード済みのファイル、ライセンス情報は残ります。
          </Node>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-dashed border-sky-300/50 p-4 sm:p-6">
        <h4 className="flex items-center gap-2 font-bold text-sky-200"><Globe size={18} />ほかに通信が発生する場面</h4>
        <ul className="mt-2 divide-y divide-white/10 text-sm text-slate-300">
          {communications.map(([when, payload, target]) => (
            <li key={when} className="grid gap-1 py-3 md:grid-cols-[1fr_1.3fr_1fr] md:gap-4">
              <span className="font-semibold text-white">{when}</span>
              <span>送る情報：{payload}</span><span className="text-sky-200">送信先：{target}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-slate-300">通信時にはIPアドレスなどのアクセス情報も記録されます。チャットには取引明細や口座番号を入力しないでください。</p>
      </div>
    </figure>
  );
}
