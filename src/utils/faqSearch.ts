// FAQのブラウザ内検索。質問文を語に分け、珍しい語・質問文やキーワードでの一致ほど高く評価する。
import type { FAQItem } from '@/data/faqData';

// 一致した場所ごとの重み
const FIELD_WEIGHT = { keyword: 3, question: 3, category: 2, answer: 1 };
// 質問の語（珍しさで重み付け）のうち、この割合以上がFAQにあれば回答候補とする
const MIN_COVERAGE = 0.5;
// 1位の得点に対してこの割合未満のFAQは、関連が薄いので出さない
const RELATIVE_CUTOFF = 0.3;

// どの質問にも付き、内容の手がかりにならない言い回し
const FILLER = /教えてください|教えて|ください|知りたい|使えますか|方法|場合/g;

// 全角半角・大文字小文字・空白・ハイフンの違いをなくす（１０４２－Ｓ → 1042s、e-Tax → etax）
const normalize = (text: string) =>
    text.normalize('NFKC').toLowerCase().replace(/([a-z0-9])[-‐‑–−](?=[a-z0-9])/g, '$1');
const compact = (text: string) => normalize(text).replace(/\s/g, '');

const latinWords = (text: string): string[] => text.match(/[a-z0-9]+/g) ?? [];

// 英数字とカタカナは単語ごと、漢字は2文字ずつに分ける（ひらがなは助詞が多いため使わない）
function toTerms(text: string): string[] {
    const kanji = (text.match(/[一-龠々]{2,}/g) ?? []).flatMap(run =>
        Array.from({ length: run.length - 1 }, (_, i) => run.slice(i, i + 2)),
    );
    return [...new Set([...latinWords(text), ...(text.match(/[ァ-ヶー]{2,}/g) ?? []), ...kanji])];
}

const includesTerm = (text: string, term: string) =>
    /^[a-z0-9]/.test(term) ? latinWords(text).some(word => word.startsWith(term)) : text.includes(term);

export function createFaqSearch(items: FAQItem[], limit = 5) {
    const docs = items.map(item => ({
        item,
        keywords: item.keywords.map(compact),
        fields: [
            [normalize(item.keywords.join(' ')), FIELD_WEIGHT.keyword],
            [normalize(item.question), FIELD_WEIGHT.question],
            [normalize(item.category), FIELD_WEIGHT.category],
            [normalize(item.answer), FIELD_WEIGHT.answer],
        ] as [string, number][],
        question: compact(item.question),
    }));

    const allKeywords = [...new Set(docs.flatMap(doc => doc.keywords))];
    const rarity = (count: number) => Math.log(1 + docs.length / (count + 0.5));

    return (query: string): FAQItem[] => {
        const text = normalize(query).trim();
        const joined = compact(query);
        if (!/[\p{L}\p{N}]/u.test(joined)) return [];

        const words = latinWords(text);
        const terms = toTerms(text.replace(FILLER, ' ')).map(term => ({
            term,
            weight: rarity(docs.filter(doc => doc.fields.some(([field]) => includesTerm(field, term))).length),
        }));
        const totalWeight = terms.reduce((sum, { weight }) => sum + weight, 0);

        // 質問に含まれる登録キーワード。「いつまで」に「いつ」が当たらないよう、長い語に含まれる短い語は除く
        const queryKeywords = allKeywords
            .filter(keyword =>
                /^[a-z0-9]+$/.test(keyword)
                    ? words.includes(keyword) || joined === keyword
                    : keyword.length > 1 && joined.includes(keyword),
            )
            .filter((keyword, _, found) => !found.some(other => other !== keyword && other.includes(keyword)));

        const scored = docs.map(doc => {
            let score = 0;
            let covered = 0;
            for (const { term, weight } of terms) {
                const matched = doc.fields.filter(([field]) => includesTerm(field, term));
                if (matched.length === 0) continue;
                covered += weight;
                score += weight * matched.reduce((sum, [, fieldWeight]) => sum + fieldWeight, 0);
            }

            // 登録キーワードが質問に丸ごと含まれる場合（「届きません」などひらがな混じりの語もここで拾う）
            const hits = doc.keywords.filter(keyword => queryKeywords.includes(keyword));
            for (const keyword of hits) {
                const count = docs.filter(other => other.keywords.includes(keyword)).length;
                score += rarity(count) * FIELD_WEIGHT.keyword * (Math.min(keyword.length, 4) / 2);
            }

            if (doc.question === joined) score += 1000;
            // 語に分けられない短い入力（「株」「はじめ」など）は、そのまま含まれるかで探す
            if (terms.length === 0 && hits.length === 0 && joined.length <= 4 && !joined.match(FILLER)) {
                score = doc.fields.reduce((sum, [field, weight]) => sum + (field.includes(joined) ? weight : 0), 0);
            }

            const relevant = terms.length === 0 || hits.length > 0 || covered / totalWeight >= MIN_COVERAGE;
            return { item: doc.item, score: relevant ? score : 0 };
        });

        const best = Math.max(...scored.map(({ score }) => score));
        return scored
            .filter(({ score }) => score > 0 && score >= best * RELATIVE_CUTOFF)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(({ item }) => item);
    };
}
