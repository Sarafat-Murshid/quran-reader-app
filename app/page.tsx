'use client';

import { useEffect, useState } from 'react';
import QuranReader from '@/components/QuranReader';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <main className="min-h-screen bg-background">
      <QuranReader />
    </main>
  );
}
