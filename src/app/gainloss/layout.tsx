// src/app/gainloss/layout.tsx
import type { Metadata } from 'next';
import { PRODUCT_NAME } from '@/config/license';

export const metadata: Metadata = {
    title: 'Firstradeの米国株の売却損益計算・円換算',
    description: 'FirstradeのGain/Loss CSVから、取得費と売却代金をそれぞれの日付のレートで円換算。確定申告の準備に、銘柄別・年間の売却損益を集計できます。',
    alternates: {
        canonical: 'https://firstrade.nomadkazoku.com/gainloss',
    },
    openGraph: {
        title: `Firstradeの米国株の売却損益計算・円換算 | ${PRODUCT_NAME}`,
        description: 'FirstradeのGain/Loss CSVから、取得費と売却代金をそれぞれの日付のレートで円換算。確定申告の準備に、銘柄別・年間の売却損益を集計できます。',
        url: 'https://firstrade.nomadkazoku.com/gainloss',
    },
};

export default function GainLossLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
