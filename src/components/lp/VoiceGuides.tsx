import { SALES_STATUS } from '@/config/license';

const guides = [
  ['demo', '無料デモの始め方', '23秒'],
  ['dividend-csv', '配当金CSVの取得', '27秒'],
  ['gainloss-csv', '売却損益CSVの取得', '23秒'],
  ['license', '無料と有料の違い', '23秒'],
];

export function VoiceGuides() {
  return (
    <section id="voice-guides" aria-labelledby="voice-title" className="scroll-mt-24 bg-navy-900 px-5 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 id="voice-title" className="text-2xl font-bold sm:text-3xl">動画で見る、FirstScopeの使い方</h2>
        <p className="mt-3 text-slate-300">まずは無料デモから。CSVの取得は、パソコン版のFirstradeでの手順です。</p>
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {guides.filter(([id]) => id !== 'license' || SALES_STATUS === 'preparing').map(([id, title, duration]) => (
            <figure key={id} className="mx-auto w-full max-w-xs">
              <figcaption className="mb-2 flex items-center justify-between gap-2 font-bold">
                {title}<span className="text-sm font-normal text-slate-300">{duration}</span>
              </figcaption>
              <video className="aspect-[9/16] w-full rounded-2xl border border-white/15 bg-black" controls playsInline preload="none"
                aria-label={title} poster={`/guides/${id}.webp`} src={`/guides/${id}.mp4`}>
                <track kind="captions" srcLang="ja" label="日本語" src={`/guides/${id}.vtt`} />
              </video>
            </figure>
          ))}
        </div>
        <p className="mt-7 text-sm leading-7 text-slate-300">
          ナレーションには開発者本人の声をもとにしたAI音声を使用しています。{' '}
          <a className="text-accent-teal underline underline-offset-4" href="https://koe-sample-jp.shidore.chatgpt.site/?utm_source=firstscope&amp;utm_medium=referral&amp;utm_campaign=voice_samples" target="_blank" rel="noopener noreferrer">声の試聴室でほかの読み方を聴く</a>
          <br />ElevenLabsでの音声利用に応じて開発者に報酬が入る場合があります。
        </p>
      </div>
    </section>
  );
}
