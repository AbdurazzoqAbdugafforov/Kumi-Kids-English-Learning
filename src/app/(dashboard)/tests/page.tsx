"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  ChevronRight,
  SlidersHorizontal,
  Sparkles,
  Rocket,
  Layers3,
  TimerReset,
  Brain,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/frontend/components/ui/KumiCard";
import { DifficultyBadge, KumiBadge } from "@/frontend/components/ui/KumiBadge";
import { KumiButton } from "@/frontend/components/ui/KumiButton";
import { formatTime } from "@/shared/utils/utils";

interface Test {
  _id: string;
  title: string;
  description: string;
  difficulty: "easy" | "medium" | "hard";
  category: string;
  timeLimit: number;
  questions: { _id: string }[];
}

const CATEGORIES = [
  "All",
  "Vocabulary",
  "Grammar",
  "Reading",
  "Listening",
  "Speaking",
];

export default function TestsPage() {
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("");
  const [error, setError] = useState("");

  const totalQuestions = useMemo(
    () => tests.reduce((sum, test) => sum + test.questions.length, 0),
    [tests],
  );

  const totalTime = useMemo(
    () => tests.reduce((sum, test) => sum + test.timeLimit, 0),
    [tests],
  );

  const hasActiveFilters = category !== "All" || Boolean(difficulty);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const queryParams = new URLSearchParams(window.location.search);
    const nextCategory = queryParams.get("category");
    const nextDifficulty = queryParams.get("difficulty");

    if (nextCategory && CATEGORIES.includes(nextCategory)) {
      setCategory(nextCategory);
    } else {
      setCategory("All");
    }

    if (nextDifficulty && ["easy", "medium", "hard"].includes(nextDifficulty)) {
      setDifficulty(nextDifficulty);
    } else {
      setDifficulty("");
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (difficulty) params.set("difficulty", difficulty);

    const loadTests = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/tests?${params.toString()}`);
        if (!response.ok) {
          setTests([]);
          setError("Failed to load tests");
          return;
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (!contentType.includes("application/json")) {
          setTests([]);
          setError("Failed to load tests");
          return;
        }

        const json = await response.json();
        setTests(json.data?.tests ?? []);
        setError("");
      } catch {
        setTests([]);
        setError("Failed to load tests");
      } finally {
        setLoading(false);
      }
    };

    loadTests();
  }, [category, difficulty]);

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr] gap-4">
        <KumiCard
          bordered
          className="bg-gradient-to-r from-kumi-blue/12 via-kumi-yellow/10 to-kumi-green/10"
        >
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h1 className="text-3xl sm:text-4xl font-black text-kumi-text flex items-center gap-2">
                <Rocket className="w-8 h-8 text-kumi-blue" />
                Tests Zone
              </h1>
              <p className="text-kumi-muted font-semibold mt-1">
                Pick a test and start earning XP!
              </p>
            </div>
            <KumiBadge
              variant="blue"
              size="sm"
              label="Modern Quiz Mode"
              icon={<Sparkles className="w-3.5 h-3.5" />}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-4">
            <div className="rounded-2xl border border-kumi-blue/30 bg-kumi-blue/8 px-3 py-2">
              <p className="text-xs font-extrabold text-kumi-blue-dark inline-flex items-center gap-1">
                <Layers3 className="w-3.5 h-3.5" />
                Test pool
              </p>
              <p className="text-xl font-black text-kumi-text mt-0.5">
                {tests.length}
              </p>
            </div>
            <div className="rounded-2xl border border-kumi-yellow/40 bg-kumi-yellow/15 px-3 py-2">
              <p className="text-xs font-extrabold text-kumi-yellow-dark inline-flex items-center gap-1">
                <Brain className="w-3.5 h-3.5" />
                Questions
              </p>
              <p className="text-xl font-black text-kumi-text mt-0.5">
                {totalQuestions}
              </p>
            </div>
            <div className="rounded-2xl border border-kumi-green/40 bg-kumi-green/15 px-3 py-2">
              <p className="text-xs font-extrabold text-kumi-green-dark inline-flex items-center gap-1">
                <TimerReset className="w-3.5 h-3.5" />
                Total time
              </p>
              <p className="text-xl font-black text-kumi-text mt-0.5">
                {formatTime(totalTime)}
              </p>
            </div>
          </div>
        </KumiCard>

        <KumiCard bordered variant="blue" className="w-full lg:w-auto">
          <p className="text-xs font-extrabold text-kumi-muted uppercase tracking-wide">
            Ready now
          </p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <p className="text-3xl font-black text-kumi-text">{tests.length}</p>
            <p className="text-xs font-bold text-kumi-muted">test available</p>
          </div>
        </KumiCard>
      </div>

      {/* Filters */}
      <KumiCard bordered className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-kumi-blue-dark" />
            <p className="font-extrabold text-kumi-text">Filters</p>
          </div>
          {hasActiveFilters && (
            <KumiButton
              size="sm"
              variant="outline"
              onClick={() => {
                setCategory("All");
                setDifficulty("");
              }}
            >
              Clear Filters
            </KumiButton>
          )}
        </div>

        {/* Category pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-full font-bold text-sm border-2 transition-all ${
                category === cat
                  ? "bg-kumi-yellow border-kumi-yellow-dark shadow-kumi-sm scale-[1.02]"
                  : "bg-white border-black/10 hover:border-kumi-yellow hover:bg-kumi-yellow/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Difficulty pills */}
        <div className="flex gap-2 flex-wrap">
          {["", "easy", "medium", "hard"].map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-4 py-2 rounded-full font-bold text-sm border-2 transition-all capitalize ${
                difficulty === d
                  ? "bg-kumi-blue border-kumi-blue-dark text-white shadow-kumi-sm scale-[1.02]"
                  : "bg-white border-black/10 hover:border-kumi-blue hover:bg-kumi-blue/5"
              }`}
            >
              {d || "All Levels"}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
          <div className="rounded-2xl bg-kumi-yellow/15 border border-kumi-yellow/40 px-3 py-2">
            <p className="text-xs font-extrabold text-kumi-yellow-dark">
              Question pool
            </p>
            <p className="text-lg font-black text-kumi-text">
              {totalQuestions}
            </p>
          </div>
          <div className="rounded-2xl bg-kumi-green/15 border border-kumi-green/40 px-3 py-2">
            <p className="text-xs font-extrabold text-kumi-green-dark">
              Total time
            </p>
            <p className="text-lg font-black text-kumi-text">
              {formatTime(totalTime)}
            </p>
          </div>
          <div className="rounded-2xl bg-kumi-blue/10 border border-kumi-blue/30 px-3 py-2">
            <p className="text-xs font-extrabold text-kumi-blue-dark">
              Current set
            </p>
            <p className="text-sm font-black text-kumi-text">
              {category}
              {difficulty ? ` · ${difficulty}` : " · all levels"}
            </p>
          </div>
        </div>
      </KumiCard>

      {/* Tests grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <KumiCard key={i} className="h-44 animate-pulse bg-black/5" />
          ))}
        </div>
      ) : error ? (
        <KumiCard bordered variant="coral" className="py-10 text-center">
          <p className="text-4xl mb-2">⚠️</p>
          <p className="text-kumi-coral font-extrabold">{error}</p>
        </KumiCard>
      ) : tests.length === 0 ? (
        <KumiCard bordered className="text-center py-14">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-xl font-extrabold text-kumi-text">
            No tests found
          </p>
          <p className="text-kumi-muted mt-2">Try changing the filters above</p>
        </KumiCard>
      ) : (
        <>
          <KumiCard
            bordered
            variant="yellow"
            className="flex items-center justify-between gap-2 flex-wrap"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-kumi-yellow-dark" />
              <p className="font-extrabold text-kumi-text">
                Suggested next test
              </p>
            </div>
            <Link
              href={`/tests/${tests[0]._id}`}
              className="font-bold text-sm text-kumi-blue hover:underline"
            >
              {tests[0].title}
            </Link>
          </KumiCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tests.map((test) => (
              <Link key={test._id} href={`/tests/${test._id}`}>
                <KumiCard
                  hoverable
                  padding="md"
                  className="h-full flex flex-col justify-between gap-4 group border-2 border-black/8 hover:border-kumi-blue/35 transition-all relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-kumi-blue via-kumi-yellow to-kumi-green" />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <DifficultyBadge difficulty={test.difficulty} />
                      <KumiBadge label={test.category} variant="blue" />
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <KumiCardTitle className="group-hover:text-kumi-blue transition-colors line-clamp-2 leading-tight">
                        {test.title}
                      </KumiCardTitle>
                      <ChevronRight className="w-5 h-5 text-kumi-muted flex-shrink-0 mt-0.5 group-hover:translate-x-1 transition-transform" />
                    </div>

                    {test.description && (
                      <p className="text-sm text-kumi-muted line-clamp-2 min-h-[2.5rem]">
                        {test.description}
                      </p>
                    )}
                  </div>

                  <div className="mt-auto space-y-3">
                    <div className="rounded-2xl bg-black/3 border border-black/8 px-3 py-2 flex items-center justify-between gap-3">
                      <span className="flex items-center gap-1 text-xs font-bold text-kumi-muted">
                        <BookOpen className="w-3.5 h-3.5" />
                        {test.questions.length} Questions
                      </span>
                      <span className="flex items-center gap-1 text-xs font-bold text-kumi-muted">
                        <Clock className="w-3.5 h-3.5" />
                        {formatTime(test.timeLimit)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-kumi-muted inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        Start and earn XP
                      </span>
                      <span className="text-xs font-extrabold text-white bg-kumi-blue px-3 py-1 rounded-full group-hover:translate-x-0.5 transition-transform">
                        Start →
                      </span>
                    </div>
                  </div>
                </KumiCard>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
