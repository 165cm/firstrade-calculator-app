import { ArrowDown, ArrowLeft, ArrowRight, FileSpreadsheet, Globe, Monitor } from 'lucide-react';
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
  ['本番のアクセス解析', 'ページ閲覧・操作イベント（集計完了など）', 'Google Analytics 4'],
  ['株価の自動取得時', '銘柄コード', 'FirstScope → Yahoo Finance'],
  ['AI相談をオンにして質問した時', '質問とオンの間の会話履歴', 'FirstScope → Google Gemini'],
  ['ライセンス認証時', 'ライセンスキー', 'FirstScope → Gumroad'],
];

export function TechnicalDataFlow() {
  return (
    <figure className="min-w-0 text-left [overflow-wrap:anywhere]">
      <figcaption className="mb-5 text-center text-sm leading-relaxed text-slate-300">
        配当金・売却損益の集計では、<strong className="text-white">CSVファイルや取引明細をサーバーに送信しません。</strong>
      </figcaption>
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-200">
        <span className="flex items-center gap-2"><Monitor size={16} className="text-accent-teal" />端末内の処理</span>
        <span className="flex items-center gap-2"><Globe size={16} className="text-sky-300" />ネットワーク通信（破線枠）</span>
      </div>
      <div className="mt-5 rounded-2xl border border-teal-300/40 p-3 sm:p-6">
        <h4 className="mb-4 flex items-center gap-2 font-bold text-accent-teal"><Monitor size={19} />お使いのブラウザ</h4>
        <div className="flex items-center justify-center gap-2 rounded-xl bg-teal-400/10 p-3 text-sm font-semibold text-white">
          <FileSpreadsheet aria-hidden className="shrink-0" size={20} />端末上のCSVを選択 → Fileオブジェクト
        </div>
        <Down />
        <Branch>
          <Node title="配当金明細 ｜ Tax Center">
            <code className="text-teal-200">Papa.parse(File)</code>
            <p>先頭行を列名として読み、空行を除外。銘柄・取引日・摘要などを取り出し、金額を数値に、取引種別を大文字に変換します。</p>
          </Node>
          <Node title="売却損益 ｜ Gain/Loss">
            <code className="text-teal-200">FileReader → Papa Parse</code>
            <p>表題・合計・口座番号の行を除外し、必須列を確認。列名と数値をそろえて再解析し、取得日・売却日を正規化します。</p>
          </Node>
        </Branch>
        <p className="mt-2 text-center text-xs leading-relaxed text-slate-300">解析エラーを検出した場合は画面に表示。売却日の形式などが無効な明細は集計から除外されます。</p>
        <Down />
        <Node title="日付ごとに為替レートを照合">
          <p>取引日、または取得日と売却日をキーに、メモリ内のキャッシュを検索します。</p>
          <div className="my-3 grid gap-3 rounded-xl border border-dashed border-sky-300/60 bg-sky-400/5 p-3 text-sky-100 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="font-semibold">未取得の場合だけ、四半期単位で通信</p>
              <div className="mt-2 flex items-center gap-2"><ArrowRight aria-hidden size={18} className="shrink-0 text-sky-300" /><code className="text-xs">GET /data/historical/2024/Q1.json</code></div>
              <div className="mt-1 flex items-center gap-2"><ArrowLeft aria-hidden size={18} className="shrink-0 text-sky-300" />日別の為替レート表（JSON）</div>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-sky-400/10 p-3 font-semibold"><Globe size={18} />FirstScope 配信サーバー</div>
          </div>
          <p>上記は取得先の例です。URLに含むのは対象年・四半期で、個別の取引日、銘柄、金額は含みません。必要に応じて別の配信パスや過去の四半期も参照します。</p>
          <p className="mt-2">取得済みの表から端末内で当日のレートを選択。欠損時は過去のレート、同じ四半期の後日のレートの順に探し、取得できなければ既定値を使います。</p>
        </Node>
        <Down />
        <Branch>
          <Node title="配当金・利子の円換算">
            <p className="mb-2 text-teal-200">ドル金額 × 取引日のレート</p>
            取引種別で配当金・利子・その他に分類し、摘要から源泉徴収額を抽出。月別・年間の合計を表示します。
          </Node>
          <Node title="売却損益の円換算">
            <p className="mb-2 text-teal-200">売却額 × 売却日のレート − 取得費 × 取得日のレート</p>
            明細ごとの円換算損益を銘柄別・月別・年間で集計。米国方式のCSV出力ではWash Sale調整額も反映します。
          </Node>
        </Branch>
        <div className="mt-3 rounded-xl border border-teal-300/30 bg-teal-400/5 p-4">
          <h5 className="text-sm font-semibold text-teal-200">配当金の1行を追う（デモデータ・一部の列を抜粋）</h5>
          <ol className="mt-3 grid gap-3 text-sm text-slate-200 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
            <li>CSVの文字列<code className="mt-1 block text-xs text-white">2024-01-02, NKE, 5.34, DIVIDEND</code></li>
            <li aria-hidden><ArrowRight size={17} className="rotate-90 text-accent-teal md:rotate-0" /></li>
            <li>数値化・日付照合<code className="mt-1 block text-xs text-white">Amount = 5.34<br />exchangeRate = 142.1</code></li>
            <li aria-hidden><ArrowRight size={17} className="rotate-90 text-accent-teal md:rotate-0" /></li>
            <li>円換算・配当金に分類<code className="mt-1 block text-xs text-white">5.34 × 142.1 = 758.814</code></li>
          </ol>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">銘柄と金額は端末内に残り、為替の取得には上記の2024年第1四半期のURLを使います。出力CSVのこの明細は四捨五入して759円です。</p>
        </div>
        <Down />
        <div className="rounded-xl bg-teal-400/10 p-3 text-center font-semibold text-white">集計済みの明細・結果 → 画面表示</div>
        <Down />
        <Branch>
          <Node title="保存オフ ｜ メモリ">
            一時データはこのタブのメモリ内で保持します。再読み込みやタブを閉じると消えます。以前に保存した分は残ります。
          </Node>
          <Node title="保存オン ｜ localStorage">
            集計済みの明細と結果をJSON形式でこのブラウザに保存し、次回復元します。元のCSVファイル自体は保存しません。
          </Node>
        </Branch>
        <Down />
        <div className="grid gap-3 md:grid-cols-2">
          <Node title="CSV出力を選んだ場合">
            <code className="text-teal-200">CSV文字列 → Blob → Object URL</code>
            <p>認証済みまたはデモの場合、ブラウザがファイルを生成して端末にダウンロードします。</p>
          </Node>
          <Node title="全機能の金融データを削除した場合">
            一時データとこのブラウザの保存分を削除します。元のCSV、ダウンロード済みのファイル、ライセンス情報は残ります。
          </Node>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-dashed border-sky-300/50 p-4 sm:p-6">
        <h4 className="flex items-center gap-2 font-bold text-sky-200"><Globe size={18} />為替取得以外の通信</h4>
        <ul className="mt-2 divide-y divide-white/10 text-sm text-slate-300">
          {communications.map(([when, payload, target]) => (
            <li key={when} className="grid gap-1 py-3 md:grid-cols-[1fr_1.3fr_1fr] md:gap-4">
              <span className="font-semibold text-white">{when}</span>
              <span>{payload}</span><span className="text-sky-200">→ {target}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-slate-300">通信時にはIPアドレスなどのアクセス情報も記録されます。チャットには取引明細や口座番号を入力しないでください。</p>
      </div>
    </figure>
  );
}
