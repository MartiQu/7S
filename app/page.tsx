'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Flame,
  HeartPulse,
  ShieldAlert,
  Sparkles,
  Star,
  Workflow
} from 'lucide-react';

import { GameModuleCard } from '@/components/game-module-card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useGame } from '@/context/game-context';

const modules = [
  {
    id: 'sort',
    title: 'Sakārtot (Sort)',
    subtitle: 'Nošķir nepieciešamo no liekā',
    scenario: 'Ražošanas zonā ejas ir piekrautas ar neizmantotām iekārtu kastēm, kas kavē piegādes plūsmu.',
    credits: 120,
    accentClass: 'bg-gradient-to-r from-rose-400 to-orange-400',
    options: [
      { id: 'sort-a', text: 'Atstāt kastes “ja nu noderēs” zonā.', isCorrect: false },
      { id: 'sort-b', text: 'Marķēt, klasificēt un izņemt nevajadzīgos priekšmetus no zonas.', isCorrect: true },
      { id: 'sort-c', text: 'Pievienot vēl vienu noliktavu bez auditēšanas.', isCorrect: false }
    ]
  },
  {
    id: 'set',
    title: 'Sakārtot vietās (Set in order)',
    subtitle: 'Viss savā vietā, vienmēr',
    scenario: 'Komanda zaudē laiku, jo instrumenti katrā maiņā tiek glabāti citā atvilktnē.',
    credits: 110,
    accentClass: 'bg-gradient-to-r from-cyan-400 to-blue-500',
    options: [
      { id: 'set-a', text: 'Ieviest ēnu kontūras, zonējumu un vizuālās etiķetes instrumentiem.', isCorrect: true },
      { id: 'set-b', text: 'Lūgt katram darbiniekam izmantot savu personīgo kārtību.', isCorrect: false },
      { id: 'set-c', text: 'Pārvietot instrumentus katru nedēļu uz jaunu vietu.', isCorrect: false }
    ]
  },
  {
    id: 'shine',
    title: 'Spodrināt (Shine)',
    subtitle: 'Tīrība = kvalitātes signāls',
    scenario: 'Uz iepakošanas līnijas atkārtoti parādās eļļas noplūdes, kas bojā produkta partijas.',
    credits: 100,
    accentClass: 'bg-gradient-to-r from-indigo-400 to-fuchsia-500',
    options: [
      { id: 'shine-a', text: 'Veikt ikdienas tīrīšanas-inspekcijas rutīnu ar cēloņu novēršanu.', isCorrect: true },
      { id: 'shine-b', text: 'Maskēt noplūdes ar absorbentu tikai audita dienā.', isCorrect: false },
      { id: 'shine-c', text: 'Samazināt kvalitātes pārbaudes biežumu.', isCorrect: false }
    ]
  },
  {
    id: 'standardize',
    title: 'Standartizēt (Standardize)',
    subtitle: 'Vienots process, prognozējams rezultāts',
    scenario: 'Katrs supervisors veido atšķirīgu dienas atskaites formu, radot kļūdainus KPI salīdzinājumus.',
    credits: 140,
    accentClass: 'bg-gradient-to-r from-emerald-400 to-lime-400',
    options: [
      { id: 'std-a', text: 'Izveidot vienotu SOP un digitālu atskaites šablonu visām maiņām.', isCorrect: true },
      { id: 'std-b', text: 'Atļaut katrai komandai pašai izvēlēties KPI definīcijas.', isCorrect: false },
      { id: 'std-c', text: 'Pāriet uz mutiskām atskaitēm bez dokumentācijas.', isCorrect: false }
    ]
  },
  {
    id: 'sustain',
    title: 'Uzturēt (Sustain)',
    subtitle: 'Disciplīna un nepārtraukta uzlabošana',
    scenario: 'Pēc veiksmīga 5S pilotprojekta rezultāti sāk kristies jau trešajā mēnesī.',
    credits: 130,
    accentClass: 'bg-gradient-to-r from-sky-400 to-teal-400',
    options: [
      { id: 'sus-a', text: 'Ieviest regulārus auditus, koučingu un komandas retrospekcijas.', isCorrect: true },
      { id: 'sus-b', text: 'Pārtraukt mērījumus pēc sākotnējā uzlabojuma.', isCorrect: false },
      { id: 'sus-c', text: 'Mainīt mērķus katru nedēļu bez secības.', isCorrect: false }
    ]
  },
  {
    id: 'safety',
    title: 'Drošība (Safety)',
    subtitle: 'Nulle negadījumu kā standarts',
    scenario: 'Noliktavas šķērsošanas zonā iekrāvēji un gājēji izmanto vienu un to pašu maršrutu.',
    credits: 150,
    accentClass: 'bg-gradient-to-r from-yellow-300 to-amber-500',
    options: [
      { id: 'safe-a', text: 'Atdalīt plūsmas ar vizuālām joslām, signāliem un drošības protokoliem.', isCorrect: true },
      { id: 'safe-b', text: 'Palielināt iekrāvēju ātrumu, lai tie ātrāk šķērsotu zonu.', isCorrect: false },
      { id: 'safe-c', text: 'Uzticēties tikai mutiskiem brīdinājumiem.', isCorrect: false }
    ]
  },
  {
    id: 'spirit',
    title: 'Gars (Spirit)',
    subtitle: 'Cilvēki virza LEAN kultūru',
    scenario: 'Darbinieki baidās piedāvāt uzlabojumus, jo iepriekš idejas netika publiski atzītas.',
    credits: 160,
    accentClass: 'bg-gradient-to-r from-purple-400 to-pink-500',
    options: [
      { id: 'spirit-a', text: 'Ieviest ideju platformu ar atzinības sistēmu un vadības atgriezenisko saiti.', isCorrect: true },
      { id: 'spirit-b', text: 'Ierobežot ierosinājumu iesniegšanu tikai vadītājiem.', isCorrect: false },
      { id: 'spirit-c', text: 'Novērst publisku uzslavu, lai saglabātu “neitralitāti”.', isCorrect: false }
    ]
  }
];

function getEfficiencyLevel(streak: number) {
  if (streak >= 7) return 'Lean Meistars';
  if (streak >= 5) return 'Kaizen Stratēģis';
  if (streak >= 3) return 'Procesu Arhitekts';
  return 'Sākuma Analītiķis';
}

export default function HomePage() {
  const { leanCredits, streak, completed, totalModules } = useGame();
  const completedCount = Object.keys(completed).length;
  const progress = Math.round((completedCount / totalModules) * 100);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-8 shadow-glass backdrop-blur-2xl"
      >
        <div className="absolute -top-10 right-0 h-48 w-48 rounded-full bg-purple-500/30 blur-3xl" />
        <div className="absolute -bottom-16 left-6 h-44 w-44 rounded-full bg-emerald-500/30 blur-3xl" />

        <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-200">
              <Workflow className="h-3.5 w-3.5" /> 7S LEAN MBA Simulators
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">7S LEAN Sistēmas Vadības Spēle</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              Trenē stratēģisko domāšanu ar īsiem biznesa scenārijiem, krāj Lean Credits un paaugstini
              efektivitātes līmeni.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Badge className="justify-center gap-1 py-2 text-sm">
              <Sparkles className="h-4 w-4" /> {leanCredits} Lean Credits
            </Badge>
            <Badge className="justify-center gap-1 py-2 text-sm">
              <Flame className="h-4 w-4 text-orange-300" /> Sērija: {streak}
            </Badge>
            <Badge className="justify-center gap-1 py-2 text-sm">
              <Star className="h-4 w-4 text-purple-300" /> {getEfficiencyLevel(streak)}
            </Badge>
          </div>
        </div>

        <div className="relative z-10 mt-6 space-y-2">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.16em] text-slate-300">
            <span>Progresija</span>
            <span>{progress}% pabeigts</span>
          </div>
          <Progress value={progress} />
        </div>
      </motion.section>

      <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Interaktīvie moduļi</h2>
            <span className="text-sm text-slate-300">Pabeigti: {completedCount}/7</span>
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {modules.map((module) => (
              <GameModuleCard key={module.id} {...module} />
            ))}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-glass backdrop-blur-xl">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold">
              <HeartPulse className="h-5 w-5 text-emerald-300" /> MBA Vadības ieskats
            </h3>
            <p className="text-sm text-slate-300">
              7S nav tikai operacionāls audits — tas ir kultūras ietvars, kas sasaista produktivitāti,
              drošību un cilvēku iesaisti ar uzņēmuma stratēģiju.
            </p>
          </div>

          <div className="rounded-3xl border border-yellow-300/20 bg-yellow-500/10 p-6 shadow-glass backdrop-blur-xl">
            <h3 className="mb-2 flex items-center gap-2 text-lg font-semibold text-yellow-200">
              <ShieldAlert className="h-5 w-5" /> Drošības brīdinājums
            </h3>
            <p className="text-sm text-yellow-100/90">
              Modulis “Drošība” piešķir visvairāk punktu, jo LEAN kultūrā cilvēka drošība vienmēr ir prioritāte.
            </p>
          </div>

          <button className="group flex w-full items-center justify-between rounded-3xl border border-white/15 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 px-5 py-4 text-left shadow-glass backdrop-blur-xl transition hover:border-cyan-300/50">
            <span>
              <span className="block text-sm text-slate-300">Nākamais līmenis</span>
              <span className="text-lg font-semibold">LEAN Black Belt Simulācija</span>
            </span>
            <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
          </button>
        </aside>
      </section>
    </main>
  );
}
