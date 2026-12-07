'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { themeFor } from '@/lib/themes';

// Keeps <html data-theme> in step with the route so the background cross-fades.
export default function ThemeSync() {
  const pathname = usePathname();
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeFor(pathname));
  }, [pathname]);
  return null;
}
