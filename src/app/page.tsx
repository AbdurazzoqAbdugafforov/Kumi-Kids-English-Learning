import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Star,
  BookOpen,
  Gamepad2,
  BarChart3,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Trophy,
  Users,
  Clock3,
} from "lucide-react";
import { KumiCard, KumiCardTitle } from "@/components/ui/KumiCard";
import { KumiButton } from "@/components/ui/KumiButton";
import { KumiBadge } from "@/components/ui/KumiBadge";
import { buildPageMetadata, getSiteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Learn English Through Play",
    pathname: "/",
    description:
      "Help children build English skills with short lessons, mini tests, and game-based learning in KUMI KIDS.",
    keywords: [
      "english for kids",
      "learn english online",
      "kids vocabulary games",
      "children language learning",
      "esl games for kids",
    ],
  }),
};

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "KUMI KIDS",
    url: getSiteUrl().toString(),
    inLanguage: "en",
    description:
      "Gamified English learning platform for children with lessons, tests, and educational mini-games.",
  };

  return (
    <div className="min-h-screen bg-kumi-bg text-kumi-text relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-kumi-blue/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-kumi-yellow/20 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 relative z-10">
        <nav className="flex items-center justify-between gap-3 flex-wrap bg-white/75 backdrop-blur-sm rounded-3xl border border-black/5 px-4 py-3">
          <div className="flex items-center gap-2">
            <Image
              src="/kumi-kids-children.svg"
              alt="KUMI KIDS children"
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl border border-black/10 bg-white p-0.5"
              unoptimized
            />
            <p className="text-2xl font-black text-kumi-text">KUMI KIDS</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <KumiButton size="sm" variant="outline">
                Kirish
              </KumiButton>
            </Link>
            <Link href="/register">
              <KumiButton size="sm">Ro'yxatdan o'tish</KumiButton>
            </Link>
          </div>
        </nav>

        <KumiCard
          bordered
          className="bg-gradient-to-r from-kumi-blue/10 via-kumi-yellow/10 to-kumi-green/10"
        >
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div className="space-y-4">
              <KumiBadge
                size="sm"
                variant="blue"
                label="Bolalar uchun sodda va qiziqarli"
                icon={<Sparkles className="w-3.5 h-3.5" />}
              />
              <h1 className="text-4xl md:text-5xl font-black leading-tight text-kumi-text">
                Ingliz tilini
                <span className="text-kumi-blue-dark"> o'yin </span>
                bilan o'rganing
              </h1>
              <p className="text-kumi-muted font-semibold text-base">
                Har kuni kichik dars, mini test va qiziqarli o'yinlar bilan
                bolalar uchun qulay o'quv tajribasi.
              </p>

              <div className="space-y-2">
                <p className="text-sm font-bold text-kumi-text inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-kumi-green-dark" />
                  5-10 daqiqalik kichik darslar
                </p>
                <p className="text-sm font-bold text-kumi-text inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-kumi-green-dark" />
                  Oson quiz va qiziqarli o'yinlar
                </p>
                <p className="text-sm font-bold text-kumi-text inline-flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-kumi-green-dark" />
                  XP yutib, har kuni o'sish
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link href="/register">
                  <KumiButton iconRight={<ArrowRight className="w-4 h-4" />}>
                    Boshlash
                  </KumiButton>
                </Link>
                <Link href="/login">
                  <KumiButton variant="outline">Hisobga kirish</KumiButton>
                </Link>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <KumiBadge variant="green" size="sm" label="Kichik darslar" />
                <KumiBadge variant="yellow" size="sm" label="Test + XP" />
                <KumiBadge variant="purple" size="sm" label="Qiziqarli o'yin" />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative w-56 h-56 rounded-full bg-white/75 border-2 border-kumi-yellow flex items-center justify-center shadow-kumi-card">
                <span className="text-8xl">🦊</span>
                <div className="absolute -top-2 -right-2">
                  <KumiBadge variant="yellow" size="sm" label="Fun" />
                </div>
                <div className="absolute -bottom-2 -left-2">
                  <KumiBadge variant="green" size="sm" label="Easy" />
                </div>
              </div>
            </div>
          </div>
        </KumiCard>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <KumiCard bordered className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-kumi-blue/15 flex items-center justify-center">
              <Users className="w-5 h-5 text-kumi-blue-dark" />
            </div>
            <div>
              <p className="text-xs font-bold text-kumi-muted">O'quvchilar</p>
              <p className="text-lg font-black text-kumi-text">1000+</p>
            </div>
          </KumiCard>
          <KumiCard bordered className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-kumi-green/15 flex items-center justify-center">
              <Clock3 className="w-5 h-5 text-kumi-green-dark" />
            </div>
            <div>
              <p className="text-xs font-bold text-kumi-muted">Kunlik dars</p>
              <p className="text-lg font-black text-kumi-text">5-10 min</p>
            </div>
          </KumiCard>
          <KumiCard bordered className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-kumi-yellow/20 flex items-center justify-center">
              <Trophy className="w-5 h-5 text-kumi-yellow-dark" />
            </div>
            <div>
              <p className="text-xs font-bold text-kumi-muted">Yutuq tizimi</p>
              <p className="text-lg font-black text-kumi-text">XP + Level</p>
            </div>
          </KumiCard>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <KumiCard bordered hoverable className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-kumi-yellow/20 mx-auto flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-kumi-yellow-dark" />
            </div>
            <KumiCardTitle className="text-lg mt-2">Darslar</KumiCardTitle>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              Sodda so'zlar va grammar
            </p>
          </KumiCard>

          <KumiCard bordered hoverable className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-kumi-blue/20 mx-auto flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-kumi-blue-dark" />
            </div>
            <KumiCardTitle className="text-lg mt-2">Testlar</KumiCardTitle>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              Tezkor quiz bilan tekshiruv
            </p>
          </KumiCard>

          <KumiCard bordered hoverable className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-kumi-green/20 mx-auto flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-kumi-green-dark" />
            </div>
            <KumiCardTitle className="text-lg mt-2">O'yinlar</KumiCardTitle>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              O'rganib o'ynash tajribasi
            </p>
          </KumiCard>

          <KumiCard bordered hoverable className="text-center">
            <div className="w-12 h-12 rounded-2xl bg-kumi-coral/20 mx-auto flex items-center justify-center">
              <Star className="w-6 h-6 text-kumi-coral-dark" />
            </div>
            <KumiCardTitle className="text-lg mt-2">Yutuqlar</KumiCardTitle>
            <p className="text-sm font-semibold text-kumi-muted mt-1">
              XP to'plang va o'sing
            </p>
          </KumiCard>
        </div>

        <KumiCard bordered className="space-y-4">
          <KumiCardTitle className="text-2xl">Qanday ishlaydi?</KumiCardTitle>
          <div className="grid md:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-black/10 bg-kumi-yellow/10 p-4">
              <p className="text-xl font-black text-kumi-text">1. O'rgan</p>
              <p className="text-sm font-semibold text-kumi-muted mt-1">
                Yangi so'zlarni ko'ring va tinglang.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-kumi-green/10 p-4">
              <p className="text-xl font-black text-kumi-text">2. Bajaring</p>
              <p className="text-sm font-semibold text-kumi-muted mt-1">
                Mini test va mashqlarni yeching.
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-kumi-blue/10 p-4">
              <p className="text-xl font-black text-kumi-text">3. Yuting</p>
              <p className="text-sm font-semibold text-kumi-muted mt-1">
                XP oling va keyingi bosqichga o'ting.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <Link href="/register">
              <KumiButton size="lg" icon={<CheckCircle2 className="w-5 h-5" />}>
                Hozir boshlash
              </KumiButton>
            </Link>
          </div>
        </KumiCard>

        <KumiCard bordered variant="yellow" className="text-center">
          <p className="text-lg font-black text-kumi-text">
            Tayyor bo'lsangiz, boshlaymiz! 🚀
          </p>
          <p className="text-sm font-semibold text-kumi-muted mt-1">
            Ro'yxatdan o'ting va birinchi darsni hoziroq oching.
          </p>
          <div className="mt-3 flex justify-center">
            <Link href="/register">
              <KumiButton iconRight={<ArrowRight className="w-4 h-4" />}>
                Bepul boshlash
              </KumiButton>
            </Link>
          </div>
        </KumiCard>

        <footer className="pt-4 pb-2 text-center text-sm font-semibold text-kumi-muted">
          © 2026 KUMI KIDS · English Learning
        </footer>
      </div>
    </div>
  );
}
