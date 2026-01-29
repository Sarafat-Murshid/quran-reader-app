"use client";

import { Card } from "@/components/ui/card";

interface VerseDisplayProps {
  verse: {
    text: string;
    number: number;
    numberInSurah: number;
  };
  translation: string;
  translationLanguage: "english" | "bengali";
  surahName: string;
  surahEnglishName: string;
  surahTranslatedName?: string;
}

export default function VerseDisplay({
  verse,
  translation,
  translationLanguage,
  surahName,
  surahEnglishName,
  surahTranslatedName,
}: VerseDisplayProps) {
  return (
    <Card className="bg-card border border-border p-8 min-h-full flex flex-col justify-center">
      {/* Surah Header */}
      <div className="border-b border-border pb-4 mb-6">
        <p className="text-sm text-muted-foreground mb-1">
          {surahEnglishName} (سورة {surahName})
          {surahTranslatedName ? ` - ${surahTranslatedName}` : ""}
        </p>
        <p className="text-sm text-muted-foreground">
          Verse {verse.numberInSurah}
        </p>
      </div>

      {/* Arabic Text */}
      <div className="mb-8 text-center">
        <p
          className="text-4xl md:text-5xl leading-loose text-foreground"
          dir="rtl"
          style={{ textAlign: "center" }}
        >
          {verse.text}
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <span className="text-sm bg-primary/20 text-primary px-3 py-1 rounded-full font-semibold">
            ۝ {verse.number}
          </span>
        </div>
      </div>

      {/* Translation */}
      {translation && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            {translationLanguage === "english"
              ? "English Translation"
              : "Bengali Translation"}
          </h3>
          <p
            className="text-lg leading-relaxed text-foreground"
            dir={translationLanguage === "bengali" ? "ltr" : "ltr"}
          >
            {translation}
          </p>
        </div>
      )}
    </Card>
  );
}
