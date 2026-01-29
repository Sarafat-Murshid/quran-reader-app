"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";

interface SurahSelectorProps {
  surahs: Array<{
    number: number;
    name: string;
    englishName: string;
    translation: string;
    ayahs: number;
  }>;
  selectedSurah: number;
  onSelectSurah: (surah: number) => void;
  translationLanguage: "english" | "bengali";
  bengaliSurahNames: Record<number, string>;
}

export default function SurahSelector({
  surahs,
  selectedSurah,
  onSelectSurah,
  translationLanguage,
  bengaliSurahNames,
}: SurahSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSurahs = surahs.filter((surah) =>
    surah.englishName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <Card className="bg-card border border-border h-full flex flex-col">
      <div className="p-4 border-b border-border bg-card z-10">
        <h2 className="text-lg font-bold text-foreground mb-4">Surahs</h2>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search Surah..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-8 bg-background border-border"
          />
        </div>
      </div>
      <ScrollArea className="flex-1 min-h-0 w-full">
        <div className="p-4 space-y-1">
          {filteredSurahs.length > 0 ? (
            filteredSurahs.map((surah) => (
              <button
                key={surah.number}
                onClick={() => onSelectSurah(surah.number)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  selectedSurah === surah.number
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-foreground hover:bg-secondary hover:text-secondary-foreground"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{surah.englishName}</p>
                    <p className="text-sm opacity-80">{surah.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {translationLanguage === "english"
                        ? surah.translation
                        : bengaliSurahNames[surah.number] || surah.translation}
                    </p>
                  </div>
                  <span className="text-xs bg-background/30 px-2 py-1 rounded">
                    {surah.ayahs}
                  </span>
                </div>
              </button>
            ))
          ) : (
            <p className="text-center text-muted-foreground py-4">
              No surahs found
            </p>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}
