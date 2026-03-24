"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Signo } from "@/lib/astrology";
import { Sparkles, ArrowRight, X, MessageCircle } from "lucide-react";

interface MatchResultProps {
  p1Name: string;
  p2Name: string;
  p1Sign: Signo;
  p2Sign: Signo;
  score: number;
  message: string;
  onReset: () => void;
  title?: string;
}

export default function MatchResult({ p1Name, p2Name, p1Sign, p2Sign, score, message, onReset, title = "Sintonia Cósmica" }: MatchResultProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scoreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.fromTo(".result-card", 
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.2 }
      );
      
      // Score count up animation
      if (scoreRef.current) {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: score,
          duration: 2,
          ease: "power2.out",
          onUpdate: function() {
            if (scoreRef.current) {
               scoreRef.current.innerText = Math.round(obj.val) + "%";
            }
          }
        });
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, [score]);

  return (
    <div ref={containerRef} className="w-full max-w-md mx-auto flex flex-col gap-6 z-10 mt-6">
      <div className="result-card p-6 rounded-3xl bg-[#0f0c29]/80 backdrop-blur-xl border border-[var(--color-primary)]/40 shadow-2xl flex flex-col items-center text-center shadow-[var(--color-primary)]/20">
        <Sparkles className="text-[--color-accent] mb-4 drop-shadow-[0_0_10px_rgba(55,232,214,0.6)]" size={48} />
        
        <h2 className="text-2xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-[--color-primary] to-white">{title}</h2>

        <div className="flex justify-between w-full items-center mb-10 px-4">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xl font-bold text-white">{p1Name}</span>
            <span className="text-sm font-bold px-3 py-1 rounded-full bg-[rgba(163,116,245,0.2)] text-[#CAB0FF] glow-primary border border-[var(--color-primary)]/30">{p1Sign.nome}</span>
          </div>
          
          <div className="text-3xl font-black text-white/30 drop-shadow-xl border border-white/10 p-4 rounded-full bg-white/5">X</div>
          
          <div className="flex flex-col items-center gap-2">
            <span className="text-xl font-bold text-white">{p2Name}</span>
            <span className="text-sm font-bold px-3 py-1 rounded-full bg-[rgba(55,232,214,0.2)] text-[--color-accent] glow-accent border border-[var(--color-accent)]/30">{p2Sign.nome}</span>
          </div>
        </div>

        <div className="mb-2 text-white/60 text-sm uppercase tracking-widest font-bold">Compatibilidade</div>
        <div 
          ref={scoreRef} 
          className="text-8xl font-black text-[#CAB0FF] mb-8"
          style={{ textShadow: "0 0 30px rgba(163,116,245,0.8), 0 0 60px rgba(55,232,214,0.6)" }}
        >
          0%
        </div>

        <div className="p-5 rounded-2xl bg-black/40 border border-[var(--color-primary)]/20 italic text-white/90 leading-relaxed shadow-inner">
          "{message}"
        </div>
      </div>
      
      <div className="flex flex-col gap-3 w-full">
        <button 
          onClick={() => alert("O Chat é uma exclusividade do plano VIP / Ouro! Em breve.")}
          className="result-card flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[--color-accent] to-teal-400 text-black font-black hover:scale-105 transition-all w-full text-center cursor-pointer shadow-[0_5px_15px_rgba(55,232,214,0.4)] text-lg"
        >
          <MessageCircle size={22} /> Ir para o Chat
        </button>
        <button 
          onClick={onReset}
          className="result-card flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-all w-full text-center cursor-pointer text-md"
        >
          Continuar Deslizando <ArrowRight size={18} />
        </button>
        <button 
          onClick={onReset}
          className="result-card flex items-center justify-center gap-2 px-4 py-2 mt-2 text-white/40 hover:text-red-400 font-medium transition-all w-full text-center cursor-pointer text-sm"
        >
          <X size={16} /> Desfazer Match
        </button>
      </div>
    </div>
  );
}
