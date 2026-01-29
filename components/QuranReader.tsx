"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import SurahSelector from "./SurahSelector";
import VerseDisplay from "./VerseDisplay";
import ReciterSelector from "./ReciterSelector";
import AudioPlayer from "./AudioPlayer";
import { bengaliSurahNames } from "@/lib/bengaliSurahs";

interface Surah {
  number: number;
  name: string;
  englishName: string;
  translation: string;
  ayahs: number;
}

interface Verse {
  number: number;
  text: string;
  numberInSurah: number;
}

interface TranslationData {
  english: string;
  bengali?: string;
}

export default function QuranReader() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<number>(1);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [translations, setTranslations] = useState<
    Record<number, TranslationData>
  >({});
  const [reciters, setReciters] = useState<Array<{ name: string; id: string }>>(
    [],
  );
  const [selectedReciter, setSelectedReciter] = useState<string>("");
  const [currentVerse, setCurrentVerse] = useState<number>(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const [translationLanguage, setTranslationLanguage] = useState<
    "english" | "bengali"
  >("english");

  // Fetch Surahs
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const response = await fetch(
          "https://quranapi.pages.dev/api/surah.json",
        );
        const data = await response.json();
        // Map API response to Surah interface
        const formattedSurahs = data.map((item: any, index: number) => ({
          number: index + 1,
          name: item.surahNameArabic,
          englishName: item.surahName,
          translation: item.surahNameTranslation,
          ayahs: item.totalAyah,
        }));
        setSurahs(formattedSurahs);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching surahs:", error);
        setLoading(false);
      }
    };

    fetchSurahs();
  }, []);

  // Fetch Verses and Translations
  useEffect(() => {
    const fetchVersesAndTranslations = async () => {
      try {
        const response = await fetch(
          `https://quranapi.pages.dev/api/${selectedSurah}.json`,
        );
        const data = await response.json();

        // Map Arabic verses
        const verseList = (data.arabic1 || []).map(
          (text: string, index: number) => ({
            number: index + 1,
            text: text,
            numberInSurah: index + 1,
          }),
        );
        setVerses(verseList);

        // Map Translations
        const translationMap: Record<number, TranslationData> = {};
        const englishTranslations = data.english || [];
        const bengaliTranslations = data.bengali || [];

        verseList.forEach((verse: Verse, index: number) => {
          translationMap[verse.number] = {
            english: englishTranslations[index] || "",
            bengali: bengaliTranslations[index] || "",
          };
        });
        setTranslations(translationMap);

        setCurrentVerse(1);
      } catch (error) {
        console.error("Error fetching verses:", error);
      }
    };

    if (selectedSurah) {
      fetchVersesAndTranslations();
    }
  }, [selectedSurah]);

  // Fetch Reciters
  useEffect(() => {
    const fetchReciters = async () => {
      try {
        const response = await fetch(
          "https://quranapi.pages.dev/api/reciters.json",
        );
        const data = await response.json();

        // Convert object to array if needed
        let reciterList: Array<{ name: string; id: string }> = [];
        if (Array.isArray(data)) {
          reciterList = data.map((reciter: any) => ({
            id: reciter.id || String(Object.keys(reciterList).length),
            name: reciter.name || reciter,
          }));
        } else if (typeof data === "object") {
          reciterList = Object.entries(data).map(
            ([key, value]: [string, any]) => ({
              id: key,
              name: typeof value === "string" ? value : value.name || value,
            }),
          );
        }

        setReciters(reciterList);
        if (reciterList.length > 0) {
          setSelectedReciter(reciterList[0].id);
        }
      } catch (error) {
        console.error("Error fetching reciters:", error);
        setReciters([]);
      }
    };

    fetchReciters();
  }, []);

  const handlePreviousVerse = () => {
    if (currentVerse > 1) {
      setCurrentVerse(currentVerse - 1);
    }
  };

  const handleNextVerse = () => {
    if (currentVerse < verses.length) {
      setCurrentVerse(currentVerse + 1);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-foreground text-lg">Loading Quran...</p>
        </div>
      </div>
    );
  }

  const currentVerseName = verses[currentVerse - 1];

  return (
    <div className="min-h-screen lg:h-screen flex flex-col bg-background lg:overflow-hidden">
      {/* Header */}
      <div className="text-center py-4 border-b border-border shrink-0 bg-card">
        <div className="max-w-7xl mx-auto px-4">
          <h1
            className="text-3xl md:text-4xl font-bold text-foreground mb-1"
            dir="rtl"
          >
            القرآن الكريم
          </h1>
          <p className="text-muted-foreground text-sm">The Holy Quran</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 lg:min-h-0 max-w-400 mx-auto w-full">
        {/* Left Sidebar - Surah List */}
        <div className="lg:col-span-3 h-96 lg:h-full overflow-hidden">
          <SurahSelector
            surahs={surahs}
            selectedSurah={selectedSurah}
            onSelectSurah={setSelectedSurah}
            translationLanguage={translationLanguage}
            bengaliSurahNames={bengaliSurahNames}
          />
        </div>

        {/* Center Content - Verse Display & Navigation */}
        <div className="lg:col-span-6 min-h-[50vh] lg:h-full flex flex-col gap-4 overflow-hidden">
          {currentVerseName ? (
            <>
              <div className="flex-1 overflow-y-auto">
                <VerseDisplay
                  verse={currentVerseName}
                  translation={
                    translationLanguage === "english"
                      ? translations[currentVerseName.number]?.english || ""
                      : translations[currentVerseName.number]?.bengali || ""
                  }
                  translationLanguage={translationLanguage}
                  surahName={
                    surahs.find((s) => s.number === selectedSurah)?.name || ""
                  }
                  surahEnglishName={
                    surahs.find((s) => s.number === selectedSurah)
                      ?.englishName || ""
                  }
                  surahTranslatedName={
                    translationLanguage === "english"
                      ? surahs.find((s) => s.number === selectedSurah)
                          ?.translation || ""
                      : bengaliSurahNames[selectedSurah] ||
                        surahs.find((s) => s.number === selectedSurah)
                          ?.translation ||
                        ""
                  }
                />
              </div>

              {/* Navigation */}
              <Card className="bg-card border border-border p-3 shrink-0">
                <div className="flex gap-4 justify-between items-center">
                  <Button
                    onClick={handlePreviousVerse}
                    disabled={currentVerse <= 1}
                    variant="outline"
                    size="default"
                    className="flex-1 bg-transparent"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>

                  <div className="text-center px-4">
                    <p className="text-xs text-muted-foreground mb-0.5">
                      Verse
                    </p>
                    <p className="text-xl font-bold text-primary">
                      {currentVerse} / {verses.length}
                    </p>
                  </div>

                  <Button
                    onClick={handleNextVerse}
                    disabled={currentVerse >= verses.length}
                    variant="default"
                    size="default"
                    className="flex-1"
                  >
                    Next
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </Card>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-muted-foreground">
              Select a Surah to start reading
            </div>
          )}
        </div>

        {/* Right Sidebar - Settings & Audio */}
        <div className="lg:col-span-3 h-auto lg:h-full flex flex-col gap-4 lg:overflow-y-auto">
          {/* Reciter & Translation Selector */}
          <Card className="bg-card border border-border p-4">
            <div className="space-y-4">
              <ReciterSelector
                reciters={reciters}
                selectedReciter={selectedReciter}
                onSelectReciter={setSelectedReciter}
              />

              <div className="flex gap-2">
                <Button
                  variant={
                    translationLanguage === "english" ? "default" : "outline"
                  }
                  onClick={() => setTranslationLanguage("english")}
                  className="flex-1"
                  size="sm"
                >
                  English
                </Button>
                <Button
                  variant={
                    translationLanguage === "bengali" ? "default" : "outline"
                  }
                  onClick={() => setTranslationLanguage("bengali")}
                  className="flex-1"
                  size="sm"
                >
                  Bengali
                </Button>
              </div>
            </div>
          </Card>

          {/* Audio Player */}
          <AudioPlayer
            surahNumber={selectedSurah}
            verseNumber={currentVerse}
            reciterId={selectedReciter}
            isPlaying={isPlaying}
            onPlayToggle={setIsPlaying}
          />
        </div>
      </div>
    </div>
  );
}
