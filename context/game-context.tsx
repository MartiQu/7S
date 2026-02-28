'use client';

import { createContext, useContext, useMemo, useState } from 'react';

type CompletedMap = Record<string, boolean>;

interface GameContextType {
  leanCredits: number;
  streak: number;
  completed: CompletedMap;
  completeModule: (id: string, points: number) => void;
  totalModules: number;
}

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [leanCredits, setLeanCredits] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completed, setCompleted] = useState<CompletedMap>({});

  const completeModule = (id: string, points: number) => {
    setCompleted((prev) => {
      if (prev[id]) return prev;
      setLeanCredits((value) => value + points);
      setStreak((value) => value + 1);
      return { ...prev, [id]: true };
    });
  };

  const value = useMemo(
    () => ({
      leanCredits,
      streak,
      completed,
      completeModule,
      totalModules: 7
    }),
    [leanCredits, streak, completed]
  );

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);

  if (!context) {
    throw new Error('useGame jālieto GameProvider ietvarā.');
  }

  return context;
}
