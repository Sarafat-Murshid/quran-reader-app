'use client';

import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

interface SurahSelectorProps {
  surahs: Array<{ number: number; name: string; englishName: string; ayahs: number }>;
  selectedSurah: number;
  onSelectSurah: (surah: number) => void;
}

export default function SurahSelector({ surahs, selectedSurah, onSelectSurah }: SurahSelectorProps) {
  return (
    <Card className="bg-card border border-border h-full sticky top-8">
      <ScrollArea className="h-96 lg:h-[calc(100vh-200px)] w-full">
        <div className="p-4">
          <h2 className="text-lg font-bold text-foreground mb-4">Surahs</h2>
          <div className="space-y-1">
            {surahs.map((surah) => (
              <button
                key={surah.number}
                onClick={() => onSelectSurah(surah.number)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  selectedSurah === surah.number
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-muted text-foreground hover:bg-secondary hover:text-secondary-foreground'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{surah.name}</p>
                    <p className="text-sm opacity-80">{surah.englishName}</p>
                  </div>
                  <span className="text-xs bg-background/30 px-2 py-1 rounded">
                    {surah.ayahs}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </ScrollArea>
    </Card>
  );
}
