"use client";

import { useState } from "react";
import { Persona } from "@prisma/client";
import { getRandomPersonas } from "@/actions/persona";
import OnboardingForm, { PersonData } from "@/components/OnboardingForm";
import SwipeStack from "@/components/SwipeStack";
import MatchResult from "@/components/MatchResult";
import { descobreSigno, calculaCompatibilidade, Signo } from "@/lib/astrology";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [step, setStep] = useState<"onboarding" | "swiping" | "match">("onboarding");
  const [user, setUser] = useState<{ p: PersonData, sign: Signo } | null>(null);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [loading, setLoading] = useState(false);

  const [matchData, setMatchData] = useState<{
    p1Name: string; p2Name: string; p1Sign: Signo; p2Sign: Signo; score: number; message: string;
  } | null>(null);

  const handleOnboard = async (p: PersonData) => {
    setLoading(true);
    const s1 = descobreSigno(Number(p.day), Number(p.month));
    setUser({ p, sign: s1 });

    // Fetch personas from DB Action
    try {
      const fetched = await getRandomPersonas(10);
      setPersonas(fetched);
    } catch (e) { console.error("Error fetching personas:", e); }

    setStep("swiping");
    setLoading(false);
  };

  const handleSwipeRight = (crush: Persona) => {
    if (!user) return;
    const crushSign = descobreSigno(crush.day, crush.month);
    const { score, msg } = calculaCompatibilidade(user.sign, crushSign);

    // Only show match screen if compatibility is > 70% or purely random for fun
    if (score >= 70) {
      setMatchData({
        p1Name: user.p.name,
        p2Name: crush.name,
        p1Sign: user.sign,
        p2Sign: crushSign,
        score,
        message: msg
      });
      setStep("match");
    }
  };

  const handleSwipeLeft = () => { };

  return (
    <main className="flex min-h-[100dvh] flex-col items-center p-6 sm:p-20 relative overflow-hidden">
      <div className="z-10 mt-6 mb-2 text-center flex flex-col items-center w-full">
        <img src="/LOGO.png" alt="Cosmic Swipe Logo" className="h-32 sm:h-70 object-contain mb-2 drop-shadow-[0_0_20px_rgba(163,116,245,0.5)]" />
        <h1 className="text-xl sm:text-2xl font-bold tracking-widest text-[#CAB0FF] uppercase mb-2 font-mono">
          Cosmic Swipe
        </h1>
        {step === "onboarding" && (
          <p className="text-white/60 max-w-sm mx-auto text-base sm:text-lg font-light mt-4">
            Crie seu perfil e deixe as estrelas alinharem seus caminhos.
          </p>
        )}
      </div>

      <div className="w-full flex justify-center flex-1">
        {step === "onboarding" && !loading && (
          <OnboardingForm onComplete={handleOnboard} />
        )}

        {step === "onboarding" && loading && (
          <div className="flex flex-col items-center justify-center mt-20 text-[--color-primary]">
            <Loader2 className="animate-spin mb-4" size={56} />
            <span className="text-white/80 animate-pulse font-medium">✨ Lendo constelações...</span>
          </div>
        )}

        {step === "swiping" && user && (
          <SwipeStack
            personas={personas}
            onSwipeRight={handleSwipeRight}
            onSwipeLeft={handleSwipeLeft}
          />
        )}

        {step === "match" && matchData && (
          <MatchResult
            {...matchData}
            onReset={() => setStep("swiping")}
            title="✨ IT'S A COSMIC MATCH! ✨"
          />
        )}
      </div>
    </main>
  );
}
