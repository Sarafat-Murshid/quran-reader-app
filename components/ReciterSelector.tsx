'use client';

import { Volume2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface ReciterSelectorProps {
  reciters: Array<{ name: string; id: string }> | undefined;
  selectedReciter: string;
  onSelectReciter: (reciterId: string) => void;
}

export default function ReciterSelector({
  reciters,
  selectedReciter,
  onSelectReciter,
}: ReciterSelectorProps) {
  return (
    <div>
      <label className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
        <Volume2 className="w-4 h-4" />
        Select Reciter
      </label>
      <Select value={selectedReciter} onValueChange={onSelectReciter}>
        <SelectTrigger className="bg-background border-border text-foreground">
          <SelectValue placeholder="Choose a reciter" />
        </SelectTrigger>
        <SelectContent>
          {Array.isArray(reciters) && reciters.map((reciter) => (
            <SelectItem key={reciter.id} value={reciter.id}>
              {reciter.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
