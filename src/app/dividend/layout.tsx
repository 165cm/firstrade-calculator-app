// src/app/dividend/layout.tsx
import type { Metadata } from 'next';
import { PRODUCT_NAME } from '@/config/license';

export const metadata: Metadata = {
    title: 'Firstradeの配当金・利子の円換算と年間集計',
    description: 'FirstradeのTax Centerから取得したCSVで、米国株の配当金と利子を取引日ごとに円換算。確定申告の準備に、月別の推移と年間の合計を確認できます。',
    alternates: {
        canonical: 'https://firstrade.nomadkazoku.com/dividend',
    },
    openGraph: {
        title: `Firstradeの配当金・利子の円換算と年間集計 | ${PRODUCT_NAME}`,
        description: 'FirstradeのTax Centerから取得したCSVで、米国株の配当金と利子を取引日ごとに円換算。確定申告の準備に、月別の推移と年間の合計を確認できます。',
        url: 'https://firstrade.nomadkazoku.com/dividend',
    },
};

export default function DividendLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
