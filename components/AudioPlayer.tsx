"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Pause, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface AudioPlayerProps {
  surahNumber: number;
  verseNumber: number;
  reciterId: string;
  isPlaying: boolean;
  onPlayToggle: (playing: boolean) => void;
}

export default function AudioPlayer({
  surahNumber,
  verseNumber,
  reciterId,
  isPlaying,
  onPlayToggle,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>("");

  // Load audio metadata
  useEffect(() => {
    const loadAudio = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(
          `https://quranapi.pages.dev/api/audio/${surahNumber}/${verseNumber}.json`,
        );
        const data = await response.json();

        // Get audio URL for selected reciter
        const reciterData = data[reciterId];
        if (reciterData && reciterData.url) {
          setAudioUrl(reciterData.url);
        } else {
          console.warn(`No audio found for reciter ${reciterId}`);
          setAudioUrl("");
        }

        setIsLoading(false);
      } catch (error) {
        console.error("Error loading audio:", error);
        setIsLoading(false);
      }
    };

    if (surahNumber && verseNumber && reciterId) {
      loadAudio();
    }
  }, [surahNumber, verseNumber, reciterId]);

  // Set audio source
  useEffect(() => {
    if (audioRef.current && audioUrl) {
      audioRef.current.src = audioUrl;
    }
  }, [audioUrl]);

  // Handle play/pause
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().catch((error) => {
        console.error("Error playing audio:", error);
        onPlayToggle(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, onPlayToggle]);

  // Update time display
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleEnded = () => {
    onPlayToggle(false);
  };

  const handlePlayClick = () => {
    onPlayToggle(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    if (!seconds || isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <Card className="bg-card border border-border p-6">
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Volume2 className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">Recitation</h3>
        </div>

        {/* Play Button */}
        <div className="flex justify-center">
          <Button
            onClick={handlePlayClick}
            disabled={isLoading || !audioUrl}
            size="lg"
            className="w-16 h-16 rounded-full"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6" />
            )}
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {isLoading && (
          <div className="text-center text-sm text-muted-foreground">
            Loading audio...
          </div>
        )}
      </div>
    </Card>
  );
}
