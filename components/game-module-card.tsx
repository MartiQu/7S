'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useGame } from '@/context/game-context';

export interface ScenarioOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface GameModuleCardProps {
  id: string;
  title: string;
  subtitle: string;
  scenario: string;
  options: ScenarioOption[];
  accentClass: string;
  credits: number;
}

export function GameModuleCard({
  id,
  title,
  subtitle,
  scenario,
  options,
  accentClass,
  credits
}: GameModuleCardProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const { completeModule, completed } = useGame();

  const alreadyDone = completed[id];

  const selected = useMemo(
    () => options.find((option) => option.id === selectedOption),
    [options, selectedOption]
  );

  const isCorrect = !!selected?.isCorrect;

  const handleAnswer = (optionId: string) => {
    if (answered || alreadyDone) return;

    setSelectedOption(optionId);
    setAnswered(true);

    const option = options.find((item) => item.id === optionId);
    if (option?.isCorrect) {
      completeModule(id, credits);
    }
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-6 shadow-glass backdrop-blur-xl',
        'hover:-translate-y-1 hover:border-white/30 hover:shadow-2xl transition-all duration-300'
      )}
    >
      <div className={cn('absolute inset-x-0 top-0 h-1', accentClass)} />

      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Badge className="gap-1">
          <Sparkles className="h-3.5 w-3.5" /> +{credits} Lean Credits
        </Badge>
      </div>

      <div className="mb-4 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-200">
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-slate-400">MBA izaicinājums</p>
        <p>{scenario}</p>
        <p className="mt-3 text-xs text-slate-400">[Attēla vietturis: atbilstošs biznesa konteksts]</p>
      </div>

      <div className="space-y-2">
        {options.map((option) => {
          const active = selectedOption === option.id;
          return (
            <button
              key={option.id}
              onClick={() => handleAnswer(option.id)}
              className={cn(
                'w-full rounded-xl border px-3 py-2 text-left text-sm transition-all duration-200',
                'border-white/15 bg-white/5 hover:border-cyan-300/50 hover:bg-white/10',
                active && option.isCorrect && 'border-emerald-400/80 bg-emerald-500/20',
                active && !option.isCorrect && 'border-rose-400/70 bg-rose-500/20',
                (answered || alreadyDone) && 'cursor-not-allowed opacity-90'
              )}
              disabled={answered || alreadyDone}
            >
              {option.text}
            </button>
          );
        })}
      </div>

      {(answered || alreadyDone) && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-xl border border-white/10 bg-black/20 p-3 text-sm"
        >
          {alreadyDone || isCorrect ? (
            <p className="flex items-center gap-2 text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Izcili! Tu izvēlējies LEAN principam atbilstošu darbību.
            </p>
          ) : (
            <p className="text-yellow-300">
              Labs mēģinājums! Pārdomā, kura darbība vislabāk samazina izšķērdējumu un paaugstina plūsmu.
            </p>
          )}
        </motion.div>
      )}
    </motion.article>
  );
}
