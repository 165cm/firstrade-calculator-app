import { VoiceGuides } from '@/components/lp/VoiceGuides';
import { ProductPreview } from '@/components/lp/ProductPreview';
import Link from 'next/link';
import { OPERATOR } from '@/config/legal';
import Image from 'next/image';
import { Download, TrendingUp, Smartphone, Zap, CheckCircle2, XCircle, Database, Quote, AlertTriangle, CreditCard, Lock, Gift } from 'lucide-react';
import { CURRENT_EDITION, IS_ON_SALE, RETURNING_USER_NOTICE, UPCOMING_EDITION } from '@/config/license';
import { CtaButtons } from '@/components/lp/CtaButtons';
import { MobileStickyCta } from '@/components/lp/MobileStickyCta';
import { ComparisonSection } from '@/components/lp/ComparisonSection';
import { FilingGuideSection } from '@/components/lp/FilingGuideSection';
import { TrustSection } from '@/components/lp/TrustSection';
import { LpFaqSection } from '@/components/lp/LpFaqSection';

// キャッシュを無効化し、常に最新のコンテンツを表示
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-clip">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 text-white min-h-[90vh] flex items-center justify-center py-20">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 noise-bg opacity-30 mix-blend-soft-light pointer-events-none" />
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-500/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse-slow" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-accent-teal/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen animate-pulse-slow delay-1000" />

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-10 pointer-events-none" />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto flex flex-col items-center">

            {/* Badge */}
            <div className="animate-fade-up opacity-0 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-brand-200 backdrop-blur-md mb-8">
              <span className="flex h-1.5 w-1.5 rounded-full bg-accent-teal shadow-[0_0_8px_rgba(45,212,191,0.8)] animate-pulse"></span>
              <span className="tracking-widest">{IS_ON_SALE ? CURRENT_EDITION.label : `${UPCOMING_EDITION.label} 準備中`}・Firstrade専用</span>
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up opacity-0 [animation-delay:100ms] text-[min(8.5vw,3.75rem)] leading-[1.3] lg:text-7xl font-heading font-extrabold tracking-tight mb-6 sm:leading-[1.2]">
              <span className="inline-block">配当金も売却損益も、</span><br />
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-white to-accent-teal drop-shadow-sm">
                まとめて円換算。
              </span>
            </h1>

            {/* Subheadline */}
            <p className="animate-fade-up opacity-0 [animation-delay:200ms] text-base sm:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed font-light tracking-wide">
              <strong className="font-semibold text-white">Firstradeの確定申告準備に。</strong><br />
              取引日ごとに為替レートを調べる手間を省き、<br className="hidden sm:block" />
              CSVの明細をブラウザで円換算し、年間の合計を算出します。
            </p>

            {/* CTA Buttons */}
            <CtaButtons placement="hero" className="animate-fade-up opacity-0 [animation-delay:300ms]" />
            <p className="mt-4 text-sm leading-relaxed text-slate-300">申告書の作成・提出には対応していません。</p>

            {/* Trust points */}
            <ul className="animate-fade-up opacity-0 [animation-delay:400ms] mt-8 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6 text-left sm:text-center text-sm text-slate-300">
              <li className="flex sm:flex-col items-center gap-2 sm:gap-1">
                <CreditCard className="h-4 w-4 text-accent-teal flex-shrink-0" />
                {IS_ON_SALE ? (
                  <span>{CURRENT_EDITION.price}（{CURRENT_EDITION.priceJpyApprox}）<br className="hidden sm:block" />{CURRENT_EDITION.validUntil}まで追加料金なし</span>
                ) : (
                  <span>{UPCOMING_EDITION.label}は{CURRENT_EDITION.price}予定<br className="hidden sm:block" /><span className="sm:hidden">（</span>{UPCOMING_EDITION.validUntil}まで追加料金なし<span className="sm:hidden">）</span></span>
                )}
              </li>
              <li className="flex sm:flex-col items-center gap-2 sm:gap-1">
                <Lock className="h-4 w-4 text-accent-teal flex-shrink-0" />
                <span>取引明細はサーバーに送らず<br className="hidden sm:block" />ブラウザ内で計算</span>
              </li>
              <li className="flex sm:flex-col items-center gap-2 sm:gap-1">
                <CheckCircle2 className="h-4 w-4 text-accent-teal flex-shrink-0" />
                <span>デモは無料。ご自身のCSVは<br className="hidden sm:block" />集計結果の一部を無料で確認</span>
              </li>
            </ul>

            {/* Product screenshot */}
            <div className="animate-fade-up opacity-0 [animation-delay:500ms] mt-12 w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/40">
              <ProductPreview hero src="/images/lp/hero.webp" title="配当金の年間集計と月次推移" />
            </div>

          </div>
        </div>
      </section>

      {/* Returning User Notice */}
      {RETURNING_USER_NOTICE && (
        <section className="relative bg-stone-50 py-6 z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto flex items-start gap-3 rounded-2xl border border-stone-200 bg-white px-5 py-4 shadow-sm">
              <Gift className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-stone-700 leading-relaxed">
                <strong className="mb-1 block text-stone-900">{RETURNING_USER_NOTICE.title}</strong>
                {RETURNING_USER_NOTICE.body}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Problem Section */}
      <section className="relative py-20 sm:py-32 bg-navy-800 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-teal/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-6 tracking-tight">
              Firstradeの確定申告準備で<br />手間がかかる円換算
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto font-light">
              配当を受け取った日、株を買った日、売った日。<br className="hidden sm:block" />
              取引が増えるほど、為替レートの照合と転記に手間がかかります。
            </p>
          </div>

          <p className="md:hidden mb-2 text-right text-xs text-slate-500">横にスワイプ →</p>
          <div className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:mx-auto md:px-0 md:pb-0 md:overflow-visible md:grid [&>*]:w-[85%] [&>*]:flex-shrink-0 [&>*]:snap-center md:[&>*]:w-auto md:grid-cols-3 md:gap-10 max-w-6xl">
            <ProblemCard
              icon={<Database className="w-8 h-8" />}
              title="特定口座がない"
              description="Firstradeには日本の特定口座がありません。日本での申告に向けて、ドル建ての明細から円換算した金額を整理します。"
            />
            <ProblemCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="取引日のレート探し"
              description="同じ銘柄から同じ金額の配当を受け取っても、受取日の為替レートによって円換算額は変わります。"
            />
            <ProblemCard
              icon={<AlertTriangle className="w-8 h-8" />}
              title="売買の計算は日付が2つ"
              description="円建ての売却損益を計算するには、取得費と売却代金をそれぞれの日付のレートで円に換算してから差し引きます。"
              isHighlight
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 sm:py-32 bg-navy-900 border-t border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
            <span className="text-accent-teal font-bold tracking-wider uppercase text-xs mb-3 block opacity-80">Features</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white mb-6 tracking-tight">
              <span className="inline-block">FirstScopeで</span><span className="inline-block">解決できること</span>
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed font-light">
              配当金は月別に、売却損益は銘柄別に。<br className="sm:hidden" />
              年間の合計と、その内訳を確認できます。
            </p>
          </div>

          <p className="md:hidden mb-2 text-right text-xs text-slate-500">横にスワイプ →</p>
          <div className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:mx-auto md:px-0 md:pb-0 md:overflow-visible md:grid [&>*]:w-[85%] [&>*]:flex-shrink-0 [&>*]:snap-center md:[&>*]:w-auto md:grid-cols-2 md:gap-6 max-w-5xl">
            <FeatureCard
              icon={<Download className="h-6 w-6 text-brand-400" />}
              title="配当金明細"
              description="Tax CenterのCSVから配当金と利子を分け、取引日ごとの為替レートで円換算。月ごとの推移をグラフで確認できます。"
              imageSrc="/images/lp/dividend.webp"
            />
            <FeatureCard
              icon={<TrendingUp className="h-6 w-6 text-accent-teal" />}
              title="売却損益"
              description="Gain/LossのCSVから取得費と売却代金をそれぞれ円換算し、銘柄別・年間の売却損益を集計します。"
              imageSrc="/images/lp/gainloss.webp"
            />
            <FeatureCard
              icon={<Zap className="h-6 w-6 text-amber-400" />}
              title="損益シミュレーター"
              description="Firstradeの損益データを貼り付けて、売却額や取得費、損益の概算を確認できます。"
              imageSrc="/images/lp/simulator.webp"
            />
            <FeatureCard
              icon={<Smartphone className="h-6 w-6 text-indigo-400" />}
              title="ポートフォリオ"
              description="【Beta】保有銘柄の情報を貼り付けると、資産配分やセクター別の内訳をグラフで確認できます。"
              imageSrc="/images/lp/portfolio.webp"
            />
          </div>

          <div className="mt-16 flex flex-col items-center gap-3">
            <p className="text-sm text-slate-400">まずはデモデータで、実際の計算画面を確認できます</p>
            <CtaButtons placement="mid_features" />
          </div>
        </div>
      </section>

      {/* How to use in filing */}
      <FilingGuideSection />
      <VoiceGuides />

      {/* Comparison */}
      <ComparisonSection />

      {/* Trust: data handling, exchange rates, payment */}
      <TrustSection />

      {/* Can/Cannot Section */}
      <section className="relative py-16 sm:py-24 bg-navy-800 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-3xl font-heading font-extrabold text-white mb-6 tracking-tight">できること / できないこと</h2>
            <p className="text-slate-400 font-light">
              FirstScopeは、確定申告の参考資料を作るための集計ツールです。<br className="hidden sm:block" />
              申告の際は、集計結果を元の取引明細と照らし合わせてください。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-navy-900 rounded-3xl p-8 border border-accent-teal/20 shadow-[0_0_30px_rgba(45,212,191,0.05)] relative overflow-hidden group hover:border-accent-teal/40 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-teal/5 rounded-bl-full" />
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-accent-teal/10 rounded-lg text-accent-teal">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-heading">できること</h3>
              </div>
              <ul className="space-y-4">
                <CanItem text="配当金の日本円換算（ECBレート適用）" />
                <CanItem text="集計結果のCSV出力（有料）" />
                <CanItem text="譲渡損益の計算補助（取得費・譲渡価額）" />
                <CanItem text="CSVの説明欄から読み取れた源泉徴収額の集計" />
              </ul>
            </div>

            <div className="bg-navy-900 rounded-3xl p-8 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-bl-full" />
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-slate-800 rounded-lg text-slate-400">
                  <XCircle className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-300 font-heading">できないこと</h3>
              </div>
              <ul className="space-y-4">
                <CannotItem text="申告書の作成・提出、e-Taxへの直接連携" />
                <CannotItem text="個別の税務相談（税理士法に抵触するため）" />
                <CannotItem text="Firstrade以外の証券会社への対応" />
                <CannotItem text="仮想通貨や他の金融商品の計算" />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="relative py-16 sm:py-24 bg-navy-900 border-t border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-brand-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-3xl font-heading font-extrabold text-white mb-4 tracking-tight">
              ユーザーの声
            </h2>
            <p className="text-sm text-slate-400">FirstScope利用者アンケートより（掲載許可済み・個人の感想です）</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <TestimonialCard
              quote="確定申告の作業時間が8時間から30分に短縮できました。特に為替レートの確認作業がなくなり本当に助かっています。"
              name="Aさん"
              role="都内在住・会社員"
            />
            <TestimonialCard
              quote="初めての確定申告でしたが、ツールのおかげで迷うことなく準備できました。画面もシンプルで使いやすいです。"
              name="Bさん"
              role="神奈川県・自営業"
            />
          </div>

          <div className="mt-16 flex justify-center">
            <CtaButtons placement="mid_testimonials" />
          </div>
        </div>
      </section>

      {/* Developer Story Section */}
      <section className="relative py-16 sm:py-24 bg-navy-900 border-t border-white/5 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-brand-500/50" />
              <span className="text-brand-400 font-bold tracking-wider uppercase text-xs">Developer Story</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-brand-500/50" />
            </div>

            <h2 className="text-3xl font-heading font-extrabold text-white mb-8 text-center tracking-tight">
              開発者より
            </h2>

            <div className="relative bg-navy-800 p-8 sm:p-12 rounded-3xl border border-white/5 shadow-2xl">
              <Quote className="absolute top-8 left-8 h-10 w-10 text-brand-500/20" />
              <div className="relative z-10 space-y-6 text-slate-300 leading-loose font-serif text-lg">
                <p>
                  「毎年、憂鬱な気持ちで確定申告をしていました。税理士も高額だし、いつも手探りでやるしかない…」
                </p>
                <p>
                  ある読者の方から頂いたこの一通のメッセージが、すべての始まりでした。<br />
                  Firstradeでの投資は魅力的ですが、確定申告の壁は想像以上に高く、孤独です。
                </p>
                <p>
                  「この悩みを抱えているのは、私一人ではない」
                </p>
                <p>
                  そう気づき、同じFirstradeユーザーとして、自分の申告にも使うために作ったのがこのツールです。
                </p>
                <p>
                  公開後は利用者の方から寄せられた声をもとに、計算ロジックの見直しを重ね、自動テストで計算結果を検証しながら毎年改良を続けています。
                </p>
                <p>
                  毎年繰り返す為替レートの確認や転記を、少しでも減らせればうれしいです。
                </p>
              </div>
              <div className="mt-8 flex items-center justify-end gap-4 border-t border-white/5 pt-6">
                <div className="text-right">
                  <p className="text-white font-bold font-heading">ぱぱぞん</p>
                  <p className="text-xs text-slate-500">個人開発者 / 米国株投資家</p>
                </div>
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center border border-white/5 overflow-hidden">
                  <Image
                    src="/images/Papazon.webp"
                    alt="Papazon"
                    width={48}
                    height={48}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-16 sm:py-24 bg-navy-800 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/grid.svg')] opacity-5 pointer-events-none" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <h2 className="text-3xl font-heading font-extrabold text-white mb-6 tracking-tight">FirstradeのCSVから円換算する手順</h2>
            <p className="text-slate-400 font-light">
              配当金と売却損益は、それぞれのCSVを使って集計します。
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-24 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-brand-500/0 via-brand-500/30 to-brand-500/0 z-0" />

            <StepCard
              number="01"
              title="CSVを読み込む"
              description="FirstradeからダウンロードしたCSVファイル（Tax Center / Gain/Loss）をドラッグ＆ドロップ。"
            />
            <StepCard
              number="02"
              title="取引日ごとに円換算"
              description="欧州中央銀行（ECB）の参照レートを使い、明細ごとの円換算額をブラウザ内で計算します。"
            />
            <StepCard
              number="03"
              title="結果を確認・保存"
              description="ドル建ての年間合計と明細の一部は無料です。円換算の年間合計、全明細、CSV出力にはライセンスが必要です。"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <LpFaqSection />

      {/* Footer CTA Section */}
      <section className="relative py-16 sm:py-24 bg-navy-900 border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 z-0 noise-bg opacity-30 mix-blend-soft-light pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-heading font-extrabold text-white mb-8 leading-tight tracking-tight">
              まずはデモで、<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-accent-teal">円換算の結果を確認。</span>
            </h2>
            <p className="text-lg text-slate-400 mb-10 leading-relaxed font-light">
              サンプルの配当明細で、計算方法や年間集計を確認できます。<br />
              登録も、ご自身のCSVも不要です。
            </p>

            <div className="flex justify-center">
              <CtaButtons placement="footer" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 pb-28 md:pb-8 bg-navy-900/80 text-slate-400 text-center text-sm border-t border-white/5 mt-auto">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8">
            <Link href="/" className="font-bold text-white hover:text-slate-300 transition-colors">
              FirstScope
            </Link>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-xs font-medium text-slate-400">
              <Link href="/legal" className="hover:text-white transition-colors">
                特定商取引法に基づく表記
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                プライバシーポリシー
              </Link>
              <Link
                href="/faq"
                className="hover:text-white transition-colors"
              >
                よくある質問
              </Link>
              <a
                href="https://majestic-gateway-e4a.notion.site/2d3e8c4088938053a31df1916c843dd0?pvs=105"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                お問い合わせ
              </a>
            </div>
          </div>
          <div className="mt-4 text-slate-500 text-xs text-center font-light">
            <p>© {new Date().getFullYear()} {OPERATOR.businessName}. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <MobileStickyCta />
    </div>
  );
}

function ProblemCard({ icon, title, description, isHighlight }: { icon: React.ReactNode; title: string; description: string; isHighlight?: boolean }) {
  return (
    <div className={`
      relative p-8 rounded-3xl border transition-all duration-300 group
      ${isHighlight
        ? 'bg-brand-900/20 border-brand-500/30 shadow-[0_0_30px_rgba(14,165,233,0.15)] z-10'
        : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
      }
    `}>
      <div className={`
        w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl transition-colors
        ${isHighlight ? 'bg-brand-500/20 text-brand-400' : 'bg-white/5 text-slate-400 group-hover:text-white group-hover:bg-white/10'}
      `}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-4 font-heading tracking-tight">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm font-light">{description}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description, imageSrc }: { icon: React.ReactNode; title: string; description: string; imageSrc?: string }) {
  return (
    <div className="group bg-navy-800 rounded-3xl p-2 border border-white/5 hover:border-white/10 transition-all duration-300">
      {imageSrc && <ProductPreview src={imageSrc} title={title} />}
      <div className="p-4 pt-2">
        <div className="flex items-center mb-3 text-brand-400">
          <div className="p-2 rounded-lg bg-white/5 border border-white/5 mr-3 group-hover:text-accent-teal transition-colors">{icon}</div>
          <h3 className="text-lg font-bold text-white tracking-tight font-heading group-hover:text-brand-300 transition-colors">{title}</h3>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed font-light group-hover:text-slate-300 transition-colors">{description}</p>
      </div>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="group relative p-8 rounded-3xl bg-navy-800 border border-white/5 text-center hover:border-brand-500/30 transition-all duration-300">
      <div className="w-12 h-12 bg-white/5 text-brand-400 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-6 group-hover:bg-brand-500 group-hover:text-white transition-colors duration-300 font-heading">
        {number}
      </div>
      <h3 className="text-xl font-bold text-white mb-3 tracking-tight font-heading">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed font-light">{description}</p>
    </div>
  )
}

function CanItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <CheckCircle2 className="h-5 w-5 text-accent-teal flex-shrink-0 mt-0.5" />
      <span className="text-slate-300 font-medium text-sm">{text}</span>
    </li>
  );
}

function CannotItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3">
      <XCircle className="h-5 w-5 text-slate-600 flex-shrink-0 mt-0.5" />
      <span className="text-slate-500 text-sm">{text}</span>
    </li>
  );
}

function TestimonialCard({ quote, name, role }: { quote: string; name: string; role: string }) {
  return (
    <div className="bg-navy-800 rounded-3xl p-8 border border-white/5 relative group hover:border-white/10 transition-colors">
      <Quote className="absolute top-8 left-8 h-8 w-8 text-brand-900/50" />
      <p className="relative z-10 text-slate-300 leading-loose mb-6 pt-6 font-light">「{quote}」</p>
      <div className="flex items-center gap-4 relative z-10 border-t border-white/5 pt-6">
        <div className="w-12 h-12 bg-gradient-to-br from-navy-700 to-navy-800 rounded-full flex items-center justify-center text-brand-400 font-bold text-lg border border-white/5">
          {name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-white font-heading">{name}</p>
          <p className="text-xs text-slate-500 uppercase tracking-wide">{role}</p>
        </div>
      </div>
    </div>
  );
}