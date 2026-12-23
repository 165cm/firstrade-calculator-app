import { FAQ_DATA, searchFAQ } from '../faqData';

const top = (query: string) => searchFAQ(query)[0]?.id;

describe('searchFAQ', () => {
    // 右側はその質問の答えとして適切なFAQ（複数可）
    test.each<[string, string[]]>([
        // 単語
        ['配当金', ['feature-dividend-2']],
        ['売却損益', ['feature-gainloss-2']],
        ['為替レート', ['exchange-1']],
        ['ライセンス', ['license-1']],
        ['CSV', ['csv-1', 'csv-2']],
        ['確定申告', ['other-1']],
        ['源泉徴収', ['feature-dividend-1']],
        ['ウォッシュセール', ['feature-gainloss-2']],
        ['wash sale', ['feature-gainloss-2']],
        ['ポートフォリオ', ['feature-portfolio-1']],
        ['シミュレーター', ['feature-simulator-1']],
        ['値段', ['license-1']],
        ['セキュリティ', ['csv-privacy']],
        ['エクスポート', ['export-1']],
        // 表記ゆれ
        ['１０４２－Ｓ', ['tax-1042s-1']],
        ['1042s', ['tax-1042s-1']],
        ['ｃｓｖ ダウンロード', ['csv-1']],
        ['etax', ['export-2', 'other-1']],
        // 文章
        ['値段はいくらですか？', ['license-1']],
        ['CSVのダウンロード方法を教えてください', ['csv-1']],
        ['CSVが読み込めない', ['csv-3']],
        ['ファイルをアップロードしたい', ['csv-2']],
        ['ライセンスキーが届きません', ['license-2']],
        ['ライセンス認証ができない', ['license-3']],
        ['為替レートはどこのものを使っていますか', ['exchange-1']],
        ['レートを自分で変更したい', ['exchange-3']],
        ['為替レートの更新頻度は？', ['exchange-4']],
        ['個人情報は安全ですか', ['csv-privacy']],
        ['取引データはサーバーに送られますか', ['csv-privacy']],
        ['無料で試せますか', ['getting-started-2', 'getting-started-3']],
        ['お金はかかりますか', ['license-1', 'getting-started-2']],
        ['画面が真っ白で何も表示されない', ['trouble-1']],
        ['保存したデータを消したい', ['trouble-2']],
        ['計算が合わない', ['trouble-3', 'feature-gainloss-2']],
        ['1042-Sが届かない', ['tax-1042s-1', 'tax-1042s-2']],
        ['修正申告は必要ですか', ['tax-1042s-3']],
        ['配当の税金が表示されない', ['feature-dividend-1']],
        ['税理士に渡せますか', ['export-2']],
        ['Firstradeの公式ツールですか？', ['other-2']],
        ['問い合わせ先はどこですか', ['other-3']],
        ['いつまで使えますか', ['license-1']],
        ['購入方法', ['license-1']],
        ['どうやって買うの', ['license-1']],
        ['ドル円はいくらで計算してる？', ['exchange-1']],
        ['土日のレートはどうなる', ['exchange-4']],
        ['ログイン情報は必要？', ['csv-privacy']],
        ['e-Taxに取り込める？', ['export-2']],
        ['返金できますか', ['license-4']],
        ['キャンセルしたい', ['license-4']],
        ['間違えて購入しました', ['license-4']],
        ['スマホで使えますか', ['getting-started-4']],
        ['iPhoneでも使える？', ['getting-started-4']],
        ['Macで動きますか', ['getting-started-4']],
        ['SBI証券に対応していますか', ['getting-started-5']],
        ['楽天証券でも使える？', ['getting-started-5']],
        ['他の証券会社のCSVは読み込めますか', ['getting-started-5']],
        ['損失が消えている', ['feature-gainloss-2']],
    ])('「%s」に合うFAQを最初に返す', (query, expected) => {
        expect(expected).toContain(top(query));
    });

    test.each(['', '   ', '？', '今日の天気は？', 'NISAに対応していますか', '本社はどこですか', 'ください', 'こんにちは'])(
        '答えのない「%s」では無関係なFAQを返さない',
        query => expect(searchFAQ(query)).toEqual([]),
    );

    test('質問文をそのまま入力すると、そのFAQが最初に出る', () => {
        for (const faq of FAQ_DATA) expect(top(faq.question)).toBe(faq.id);
    });

    test('最大5件まで返す', () => {
        expect(searchFAQ('CSV').length).toBeLessThanOrEqual(5);
    });
});
