export function CalculationDetails({ label, formula }: { label: string; formula: string }) {
  return (
    <details className="mb-3 text-sm text-slate-600">
      <summary className="cursor-pointer">{label}　<span className="underline underline-offset-2">計算方法</span></summary>
      <p className="mt-2">{formula}</p>
      <p>為替は欧州中央銀行（ECB）の参照レートを使用します。当日のレートがない場合は過去のレートを優先し、取得できない場合は同じ四半期の後日のレートや既定値を使うことがあります。</p>
    </details>
  );
}
