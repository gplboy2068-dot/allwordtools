import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Check,
  Dices,
  Eraser,
  Flame,
  Heart,
  Lightbulb,
  RotateCcw,
  Share2,
  Shuffle,
  Timer,
  Trophy,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/I18nProvider";
import { uiText } from "@/i18n/ui-template";
import { Button } from "@/components/ui/button";
import { mulberry32, seedFromString, shuffleWith } from "@/lib/quiz-content";
import { completeDaily, copyText, loadJSON, saveJSON } from "@/lib/engagement";
import { WORD_GROUPS_PUZZLES } from "@/data/word-groups-puzzles";

/**
 * Daily Word Groups — an original AllWordTools game.
 *
 * Twelve words hide three groups of four. The player picks four words and
 * submits; four mistakes end the round. The daily puzzle is deterministic
 * from the UTC date, so everyone worldwide gets the same board on the same
 * UTC day, and a seeded shuffle per 64-day cycle means the sequence never
 * simply repeats. Practice mode deals random puzzles without limit.
 *
 * Progress, streaks and statistics live in localStorage — no account, no
 * backend — following the site's engagement kit.
 */

const MAX_MISTAKES = 4;
const HINT_COST = 75;
const STATS_KEY = "awt-word-groups-stats-v1";
const DAILY_KEY = "awt-word-groups-daily-v1";
/** Puzzle #1 fell on this UTC date. */
const EPOCH_UTC = Date.UTC(2026, 11, 21);

type Mode = "daily" | "practice";
type Status = "playing" | "won" | "lost";

interface Stats {
  played: number;
  won: number;
  streak: number;
  bestStreak: number;
  lastDailyWin: string | null;
}

interface Round {
  puzzleIndex: number;
  /** Unsolved words still on the board, in display order. */
  board: string[];
  /** Solved group indexes, in the order the player found them. */
  solved: number[];
  mistakes: number;
  /** Group indexes whose clue the player has revealed. */
  hints: number[];
  /** Every submitted guess, as group indexes per word — powers the share grid. */
  guesses: number[][];
  /** Sorted word keys of submitted guesses, so repeats don't cost a mistake. */
  guessKeys: string[];
  elapsed: number;
  started: boolean;
  status: Status;
  counted: boolean;
}

const GROUP_STYLES = [
  "border-honey/60 bg-honey/15",
  "border-emerald-600/40 bg-emerald-600/10",
  "border-primary/40 bg-primary/10",
];
const GROUP_DOTS = ["🟡", "🟢", "🔵"];

function utcDateStr(offsetDays = 0): string {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  return d.toISOString().slice(0, 10);
}

function dailyPuzzle(): { index: number; number: number; date: string } {
  const now = new Date();
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const day = Math.round((today - EPOCH_UTC) / 86_400_000);
  const n = WORD_GROUPS_PUZZLES.length;
  const cycle = Math.floor(day / n);
  const position = day - cycle * n;
  const order = shuffleWith(
    WORD_GROUPS_PUZZLES.map((_, i) => i),
    mulberry32(seedFromString(`word-groups-cycle-${cycle}`)),
  );
  return { index: order[position], number: day + 1, date: utcDateStr() };
}

function freshRound(puzzleIndex: number, seed: string): Round {
  const words = WORD_GROUPS_PUZZLES[puzzleIndex].groups.flatMap((g) => g.words);
  return {
    puzzleIndex,
    board: shuffleWith(words, mulberry32(seedFromString(seed))),
    solved: [],
    mistakes: 0,
    hints: [],
    guesses: [],
    guessKeys: [],
    elapsed: 0,
    started: false,
    status: "playing",
    counted: false,
  };
}

function scoreOf(round: Round): number {
  if (round.status === "lost") return round.solved.length * 150;
  const timePenalty = Math.min(200, Math.floor(round.elapsed / 30) * 10);
  return Math.max(100, 1000 - round.mistakes * 100 - round.hints.length * HINT_COST - timePenalty);
}

function fmtTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${`${seconds % 60}`.padStart(2, "0")}`;
}

export function DailyWordGroups() {
  const { locale } = useI18n();
  const t = (key: string, fallback: string) => uiText(locale, key, fallback);

  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<Mode>("daily");
  const [daily, setDaily] = useState(() => dailyPuzzle());
  const [round, setRound] = useState<Round | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [message, setMessage] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState<Stats>({
    played: 0,
    won: 0,
    streak: 0,
    bestStreak: 0,
    lastDailyWin: null,
  });

  // First client render: restore today's progress (or deal a fresh board).
  useEffect(() => {
    const d = dailyPuzzle();
    setDaily(d);
    setStats(
      loadJSON<Stats>(STATS_KEY, { played: 0, won: 0, streak: 0, bestStreak: 0, lastDailyWin: null }),
    );
    const saved = loadJSON<{ date: string; round: Round | null }>(DAILY_KEY, { date: "", round: null });
    setRound(
      saved.date === d.date && saved.round && saved.round.puzzleIndex === d.index
        ? saved.round
        : freshRound(d.index, `word-groups-board-${d.date}`),
    );
    setMounted(true);
  }, []);

  // Persist daily progress so a revisit resumes instead of restarting.
  useEffect(() => {
    if (mounted && mode === "daily" && round) saveJSON(DAILY_KEY, { date: daily.date, round });
  }, [mounted, mode, round, daily.date]);

  // Timer runs only while a round is actually being played.
  useEffect(() => {
    if (!round?.started || round.status !== "playing") return;
    const id = setInterval(
      () => setRound((r) => (r && r.status === "playing" ? { ...r, elapsed: r.elapsed + 1 } : r)),
      1000,
    );
    return () => clearInterval(id);
  }, [round?.started, round?.status]);

  const puzzle = round ? WORD_GROUPS_PUZZLES[round.puzzleIndex] : null;
  const groupOf = useMemo(() => {
    const map = new Map<string, number>();
    puzzle?.groups.forEach((g, gi) => g.words.forEach((w) => map.set(w, gi)));
    return map;
  }, [puzzle]);

  const liveStreak =
    stats.lastDailyWin === utcDateStr() || stats.lastDailyWin === utcDateStr(-1) ? stats.streak : 0;

  function startPractice() {
    let index = Math.floor(Math.random() * WORD_GROUPS_PUZZLES.length);
    if (round && WORD_GROUPS_PUZZLES.length > 1 && index === round.puzzleIndex) {
      index = (index + 1) % WORD_GROUPS_PUZZLES.length;
    }
    setMode("practice");
    setRound(freshRound(index, `practice-${index}-${Date.now()}`));
    setSelected([]);
    setMessage("");
    setCopied(false);
  }

  function backToDaily() {
    const saved = loadJSON<{ date: string; round: Round | null }>(DAILY_KEY, { date: "", round: null });
    setMode("daily");
    setRound(
      saved.date === daily.date && saved.round
        ? saved.round
        : freshRound(daily.index, `word-groups-board-${daily.date}`),
    );
    setSelected([]);
    setMessage("");
    setCopied(false);
  }

  function finish(next: Round) {
    if (next.counted || next.status === "playing") return next;
    next = { ...next, counted: true };
    setStats((s) => {
      let { streak, bestStreak, lastDailyWin } = s;
      if (mode === "daily") {
        if (next.status === "won") {
          streak = lastDailyWin === utcDateStr(-1) ? streak + 1 : 1;
          lastDailyWin = utcDateStr();
          bestStreak = Math.max(bestStreak, streak);
          completeDaily();
        } else {
          streak = 0;
        }
      }
      const updated: Stats = {
        played: s.played + 1,
        won: s.won + (next.status === "won" ? 1 : 0),
        streak,
        bestStreak,
        lastDailyWin,
      };
      saveJSON(STATS_KEY, updated);
      return updated;
    });
    return next;
  }

  function toggle(word: string) {
    if (!round || round.status !== "playing") return;
    if (!round.started) setRound({ ...round, started: true });
    setMessage("");
    setSelected((s) =>
      s.includes(word) ? s.filter((w) => w !== word) : s.length < 4 ? [...s, word] : s,
    );
  }

  function submit() {
    if (!round || !puzzle || selected.length !== 4 || round.status !== "playing") return;
    const guessGroups = selected.map((w) => groupOf.get(w) ?? -1);
    const guessKey = [...selected].sort().join(",");
    const already = (round.guessKeys ?? []).includes(guessKey);
    if (already) {
      setMessage(t("wg.alreadyGuessed", "You have already tried those four together."));
      return;
    }

    let next: Round = {
      ...round,
      guesses: [...round.guesses, guessGroups],
      guessKeys: [...(round.guessKeys ?? []), guessKey],
    };

    if (new Set(guessGroups).size === 1) {
      const gi = guessGroups[0];
      next = {
        ...next,
        solved: [...next.solved, gi],
        board: next.board.filter((w) => groupOf.get(w) !== gi),
      };
      if (next.solved.length === 3) next = { ...next, status: "won" };
      setMessage(
        next.status === "won"
          ? ""
          : `${t("wg.groupFound", "That's a group")}: ${puzzle.groups[gi].name}`,
      );
      setSelected([]);
    } else {
      next = { ...next, mistakes: next.mistakes + 1 };
      const counts = [0, 1, 2].map((gi) => guessGroups.filter((g) => g === gi).length);
      if (next.mistakes >= MAX_MISTAKES) {
        next = { ...next, status: "lost" };
        setMessage("");
        setSelected([]);
      } else {
        setMessage(
          Math.max(...counts) === 3
            ? t("wg.threeTogether", "Close — 3 of these belong together.")
            : t("wg.notGroup", "Those four don't share a hidden link. Try another combination."),
        );
      }
    }
    setRound(finish(next));
  }


  function useHint() {
    if (!round || !puzzle || round.status !== "playing") return;
    const target = [0, 1, 2].find((gi) => !round.solved.includes(gi) && !round.hints.includes(gi));
    if (target === undefined) return;
    setRound({ ...round, started: true, hints: [...round.hints, target] });
    setMessage("");
  }

  async function share() {
    if (!round) return;
    const title =
      mode === "daily" ? `Daily Word Groups #${daily.number} · ${daily.date}` : "Daily Word Groups · Practice";
    const grid = round.guesses.map((g) => g.map((gi) => GROUP_DOTS[gi] ?? "⬜").join("")).join("\n");
    const lines = [
      title,
      round.status === "won"
        ? `Solved all 3 groups · ${round.mistakes} mistake${round.mistakes === 1 ? "" : "s"} · ${fmtTime(round.elapsed)} · ${scoreOf(round)} pts`
        : `Found ${round.solved.length} of 3 groups · ${scoreOf(round)} pts`,
      ...(grid ? [grid] : []),
      "www.allwordtools.com/tool/daily-word-groups",
    ];
    if (await copyText(lines.join("\n"))) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  }

  if (!mounted || !round || !puzzle) {
    return (
      <div className="rounded-3xl border border-border/70 bg-card p-5 shadow-lift sm:p-7" aria-busy="true">
        <p className="font-display text-xl font-semibold">{t("wg.title", "Daily Word Groups")}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {t("wg.how", "Twelve words hide three groups of four. Pick four words that belong together, then submit — you can afford four mistakes.")}
        </p>
        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="h-14 animate-pulse rounded-2xl bg-secondary/60" />
          ))}
        </div>
      </div>
    );
  }

  const mistakesLeft = MAX_MISTAKES - round.mistakes;
  const hintsAvailable = [0, 1, 2].some((gi) => !round.solved.includes(gi) && !round.hints.includes(gi));
  const revealed = round.status === "lost" ? [0, 1, 2] : round.solved;

  return (
    <div className="rounded-3xl border border-border/70 bg-card p-5 shadow-lift sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-semibold sm:text-2xl">
            {mode === "daily"
              ? `${t("wg.todayPuzzle", "Today's puzzle")} #${daily.number}`
              : t("wg.practicePuzzle", "Practice puzzle")}
          </h2>
          <p className="mt-1 max-w-xl text-sm text-muted-foreground">
            {t("wg.how", "Twelve words hide three groups of four. Pick four words that belong together, then submit — you can afford four mistakes.")}
          </p>
        </div>
        <div className="flex gap-2" role="tablist" aria-label={t("wg.title", "Daily Word Groups")}>
          <Button
            size="sm"
            variant={mode === "daily" ? "default" : "outline"}
            onClick={backToDaily}
            aria-pressed={mode === "daily"}
          >
            <CalendarDays /> {t("wg.daily", "Daily")}
          </Button>
          <Button
            size="sm"
            variant={mode === "practice" ? "default" : "outline"}
            onClick={startPractice}
            aria-pressed={mode === "practice"}
          >
            <Dices /> {t("wg.practice", "Practice")}
          </Button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-muted-foreground">
          <Timer className="h-3.5 w-3.5" /> {fmtTime(round.elapsed)}
        </span>
        <span
          className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-muted-foreground"
          aria-label={`${mistakesLeft} ${t("wg.mistakesLeft", "mistakes left")}`}
        >
          {Array.from({ length: MAX_MISTAKES }).map((_, i) => (
            <Heart
              key={i}
              className={cn("h-3.5 w-3.5", i < mistakesLeft ? "fill-destructive text-destructive" : "opacity-30")}
            />
          ))}
        </span>
        {liveStreak > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/10 px-3 py-1.5 text-orange-600 dark:text-orange-400">
            <Flame className="h-3.5 w-3.5" /> {liveStreak}-{t("wg.dayStreak", "day streak")}
          </span>
        )}
        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-3 py-1.5 text-muted-foreground">
          <Trophy className="h-3.5 w-3.5" /> {stats.won}/{stats.played} {t("wg.wonOfPlayed", "won")}
          {stats.bestStreak > 0 && ` · ${t("wg.bestStreak", "Best streak")}: ${stats.bestStreak}`}
        </span>
      </div>

      {revealed.length > 0 && (
        <div className="mt-5 space-y-2">
          {revealed.map((gi) => (
            <div key={gi} className={cn("rounded-2xl border px-4 py-3 text-center", GROUP_STYLES[gi])}>
              <p className="font-display text-sm font-bold uppercase tracking-wide sm:text-base">
                {puzzle.groups[gi].name}
                {round.status === "lost" && !round.solved.includes(gi) && (
                  <span className="ml-2 text-xs font-semibold normal-case text-muted-foreground">
                    ({t("wg.missed", "missed")})
                  </span>
                )}
              </p>
              <p className="mt-0.5 text-xs font-semibold tracking-wide text-muted-foreground sm:text-sm">
                {puzzle.groups[gi].words.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      )}

      {round.status === "playing" && (
        <>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {round.board.map((word) => {
              const isSelected = selected.includes(word);
              return (
                <button
                  key={word}
                  type="button"
                  onClick={() => toggle(word)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex min-h-14 items-center justify-center rounded-2xl border px-1 py-2 text-center text-[11px] font-bold uppercase tracking-wide transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground shadow"
                      : "border-border/70 bg-secondary/40 hover:border-honey/60 hover:bg-accent",
                  )}
                >
                  {word}
                </button>
              );
            })}
          </div>

          <p className="mt-3 min-h-5 text-center text-sm font-medium" role="status" aria-live="polite">
            {message || (selected.length > 0 ? `${selected.length}/4 ${t("wg.selected", "selected")}` : "")}
          </p>

          {round.hints.length > 0 && (
            <ul className="mx-auto mt-1 max-w-xl space-y-1 text-center text-sm text-muted-foreground">
              {round.hints
                .filter((gi) => !round.solved.includes(gi))
                .map((gi) => (
                  <li key={gi} className="inline-flex items-center gap-1.5">
                    <Lightbulb className="h-4 w-4 shrink-0 text-honey" /> {puzzle.groups[gi].clue}
                  </li>
                ))}
            </ul>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setRound({ ...round, board: shuffleWith(round.board, Math.random) })
              }
            >
              <Shuffle /> {t("wg.shuffle", "Shuffle")}
            </Button>
            <Button variant="outline" size="sm" onClick={() => setSelected([])} disabled={!selected.length}>
              <Eraser /> {t("wg.clear", "Clear")}
            </Button>
            <Button variant="outline" size="sm" onClick={useHint} disabled={!hintsAvailable}>
              <Lightbulb /> {t("wg.hint", "Hint")} (−{HINT_COST})
            </Button>
            <Button onClick={submit} disabled={selected.length !== 4}>
              <Check /> {t("wg.submit", "Submit four")}
            </Button>
          </div>
        </>
      )}

      {round.status !== "playing" && (
        <div className="mt-6 text-center">
          <p className="font-display text-2xl font-semibold">
            {round.status === "won"
              ? round.mistakes === 0
                ? t("wg.winPerfect", "Perfect — not a single mistake!")
                : t("wg.winTitle", "All three groups found!")
              : t("wg.loseTitle", "Out of mistakes — here is how it fit together.")}
          </p>
          <p className="mt-3 font-display text-5xl font-bold text-honey">{scoreOf(round)}</p>
          <p className="text-sm text-muted-foreground">{t("wg.points", "points")}</p>
          <div className="mx-auto mt-5 grid max-w-md grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-secondary/50 px-2 py-3">
              <p className="font-display text-lg font-bold">{fmtTime(round.elapsed)}</p>
              <p className="text-xs text-muted-foreground">{t("wg.time", "Time")}</p>
            </div>
            <div className="rounded-2xl bg-secondary/50 px-2 py-3">
              <p className="font-display text-lg font-bold">{round.mistakes}</p>
              <p className="text-xs text-muted-foreground">{t("wg.mistakes", "Mistakes")}</p>
            </div>
            <div className="rounded-2xl bg-secondary/50 px-2 py-3">
              <p className="font-display text-lg font-bold">{round.hints.length}</p>
              <p className="text-xs text-muted-foreground">{t("wg.hintsUsed", "Hints used")}</p>
            </div>
          </div>
          {mode === "daily" && (
            <p className="mt-4 text-sm text-muted-foreground">
              {t("wg.comeBack", "A fresh daily puzzle arrives at midnight UTC. Practice puzzles are unlimited until then.")}
            </p>
          )}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            <Button onClick={share}>
              <Share2 /> {copied ? t("wg.copied", "Copied!") : t("wg.share", "Copy result")}
            </Button>
            <Button variant="outline" onClick={startPractice}>
              <RotateCcw /> {t("wg.newPuzzle", "New practice puzzle")}
            </Button>
            {mode === "practice" && (
              <Button variant="outline" onClick={backToDaily}>
                <CalendarDays /> {t("wg.backDaily", "Today's puzzle")}
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
