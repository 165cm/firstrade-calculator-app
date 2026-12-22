// src/components/ClientLayout.tsx
'use client';
import { useServiceWorker } from '@/hooks/useServiceWorker';
import { LicenseProvider } from '@/contexts/LicenseContext';
import { modeKey, clearKey } from '@/utils/storage/financialStorage';
import { type ReactNode, useEffect } from 'react';

export default function ClientLayout({ children }: { children: ReactNode }) {
  useServiceWorker();
  useEffect(() => {
    // 他のタブで設定変更・削除した後に古い入力や結果を再保存しない。
    const sync = (event: StorageEvent) => {
      if (event.key === modeKey || event.key === clearKey) window.location.reload();
    };
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) window.location.reload();
    };
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', restore);
    return () => {
      window.removeEventListener('storage', sync);
      window.removeEventListener('pageshow', restore);
    };
  }, []);
  return <LicenseProvider>{children}</LicenseProvider>;
}