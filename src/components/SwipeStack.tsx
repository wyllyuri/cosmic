"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Persona } from "@prisma/client";
import { Info, X, Heart } from "lucide-react";

interface SwipeStackProps {
  personas: Persona[];
  onSwipeRight: (persona: Persona) => void;
  onSwipeLeft: (persona: Persona) => void;
}

export default function SwipeStack({ personas, onSwipeRight, onSwipeLeft }: SwipeStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showProfile, setShowProfile] = useState<Persona | null>(null);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);

  const activePersona = personas[currentIndex];

  const handleSwipe = (direction: "left" | "right") => {
    if (!activePersona) return;
    setExitDirection(direction);
    
    setTimeout(() => {
      if (direction === "right") {
        onSwipeRight(activePersona);
      } else {
        onSwipeLeft(activePersona);
      }
      setCurrentIndex((prev) => prev + 1);
      setExitDirection(null);
    }, 200); // Small delay to allow exit animation to begin
  };

  if (currentIndex >= personas.length) {
    return (
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="text-white text-center mt-20 p-8 bg-black/40 rounded-3xl border border-white/10"
      >
        <h2 className="text-2xl font-bold mb-2">Fim da Linha Cósmica</h2>
        <p className="text-white/60">Novas almas estarão disponíveis em breve.</p>
      </motion.div>
    );
  }

  return (
    <div className="relative w-full max-w-sm h-[500px] flex items-center justify-center mt-8">
      <AnimatePresence>
        {personas.map((persona, index) => {
          if (index < currentIndex) return null;
          if (index > currentIndex + 2) return null; // Only render top 3 for performance

          const isTop = index === currentIndex;

          return (
            <motion.div
              key={persona.id}
              className="absolute w-full h-full bg-cover bg-center rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
              style={{
                backgroundImage: `url(${persona.image})`,
                zIndex: personas.length - index,
              }}
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{
                scale: isTop ? 1 : 0.95 - (index - currentIndex) * 0.05,
                y: isTop ? 0 : (index - currentIndex) * 20,
                opacity: 1,
                x: isTop && exitDirection === "left" ? -400 : isTop && exitDirection === "right" ? 400 : 0,
                rotate: isTop && exitDirection === "left" ? -20 : isTop && exitDirection === "right" ? 20 : 0,
              }}
              transition={{ duration: 0.3 }}
              exit={{ opacity: 0 }}
              drag={isTop ? "x" : false}
              dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
              onDragEnd={(e, { offset }) => {
                const swipe = offset.x;
                if (swipe > 100) {
                  handleSwipe("right");
                } else if (swipe < -100) {
                  handleSwipe("left");
                }
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
              
              <div className="absolute bottom-0 w-full p-6 text-white text-left flex flex-col pointer-events-none">
                <div className="flex justify-between items-end mb-2">
                  <h2 className="text-3xl font-black drop-shadow-lg">{persona.name}</h2>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setShowProfile(persona); }}
                    className="pointer-events-auto p-3 bg-white/20 rounded-full backdrop-blur hover:bg-white/30 transition-all border border-white/20"
                  >
                    <Info size={24} />
                  </button>
                </div>
                <div className="flex gap-2 mb-3 pointer-events-none">
                   <span className="px-3 py-1 bg-[var(--color-primary)]/80 text-white text-xs font-bold rounded-full backdrop-blur-md">
                     Nasc. {persona.day}/{persona.month}
                   </span>
                </div>
                <p className="text-sm opacity-90 line-clamp-2">{persona.bio}</p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
      
      {/* Controls Container */}
      <div className="absolute -bottom-24 w-full flex justify-center gap-6 z-10">
        <button 
          onClick={() => handleSwipe("left")} 
          className="p-5 bg-black/60 backdrop-blur-md text-red-500 border border-red-500/30 rounded-full hover:bg-red-500/20 hover:scale-110 hover:border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)] transition-all"
        >
          <X size={36} strokeWidth={3} />
        </button>
        <button 
          onClick={() => handleSwipe("right")} 
          className="p-5 bg-black/60 backdrop-blur-md text-green-400 border border-green-400/30 rounded-full hover:bg-green-400/20 hover:scale-110 hover:border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.2)] transition-all"
        >
          <Heart size={36} strokeWidth={3} />
        </button>
      </div>

      {/* Expanded Profile Modal */}
      <AnimatePresence>
        {showProfile && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
            onClick={() => setShowProfile(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 50 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              className="bg-[#0b0817] border border-[var(--color-primary)]/40 rounded-3xl w-full max-w-sm overflow-hidden text-white shadow-2xl shadow-[var(--color-primary)]/20"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-full h-64 bg-cover bg-center" style={{ backgroundImage: `url(${showProfile.image})` }} />
              <div className="p-6">
                <h2 className="text-3xl font-bold mb-1 flex items-center gap-2">
                  {showProfile.name}
                  <SparkleIcon size={24} className="text-[var(--color-accent)]" />
                </h2>
                <div className="mb-4 text-white/50 text-sm">Nascido em {showProfile.day}/{showProfile.month}</div>
                
                <h3 className="text-lg font-semibold text-[var(--color-primary)] mb-2">Sobre o Mapa</h3>
                <p className="opacity-90 leading-relaxed mb-6">{showProfile.bio}</p>
                
                <button 
                  className="w-full p-4 rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] border border-[var(--color-primary)]/50 font-bold hover:bg-[var(--color-primary)] hover:text-white transition-all glow-primary"
                  onClick={() => setShowProfile(null)}
                >
                  Continuar Deslizando
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sparkle inline component
const SparkleIcon = ({ size, className }: { size: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
  </svg>
)
