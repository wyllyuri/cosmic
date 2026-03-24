"use client";

import { useState } from "react";
import { User, Calendar, Sparkles } from "lucide-react";

export type PersonData = { name: string; day: string; month: string };

export default function OnboardingForm({ onComplete }: { onComplete: (d: PersonData) => void }) {
  const [data, setData] = useState<PersonData>({ name: "", day: "", month: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(data.name && data.day && data.month) {
      onComplete(data);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-6 z-10 mt-10">
      <div className="flex flex-col gap-5 p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">
        <h3 className="font-semibold text-xl text-[--color-primary] flex items-center justify-center gap-2 mb-2 text-center">
           Quem é você?
        </h3>
        
        <div className="relative">
          <User className="absolute left-4 top-4 text-[--color-primary]/50" size={18} />
          <input 
            type="text" 
            placeholder="Seu Nome"
            className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 pl-12 outline-none focus:border-[--color-primary] text-white transition-all focus:shadow-[0_0_15px_rgba(163,116,245,0.2)]"
            value={data.name}
            onChange={(e) => setData({...data, name: e.target.value})}
            required
          />
        </div>
        
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Calendar className="absolute left-4 top-4 text-[--color-primary]/50" size={18} />
            <input 
              type="number" 
              placeholder="Dia"
              min="1" max="31"
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 pl-12 outline-none focus:border-[--color-primary] text-white transition-all text-center focus:shadow-[0_0_15px_rgba(163,116,245,0.2)]"
              value={data.day}
              onChange={(e) => setData({...data, day: e.target.value})}
              required
            />
          </div>
          <div className="flex-1 relative">
            <Calendar className="absolute left-4 top-4 text-[--color-primary]/50" size={18} />
            <input 
              type="number" 
              placeholder="Mês"
              min="1" max="12"
              className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 pl-12 outline-none focus:border-[--color-primary] text-white transition-all text-center focus:shadow-[0_0_15px_rgba(163,116,245,0.2)]"
              value={data.month}
              onChange={(e) => setData({...data, month: e.target.value})}
              required
            />
          </div>
        </div>
        
        <button 
          type="submit"
          className="mt-6 px-8 py-4 rounded-2xl bg-gradient-to-r from-[--color-primary] to-[--color-primary-dark] text-white font-bold text-lg hover:scale-105 transition-all duration-300 glow-primary flex justify-center items-center gap-2 shadow-[0_10px_30px_rgba(163,116,245,0.3)] cursor-pointer"
        >
          <Sparkles size={20} /> Entrar no Oráculo
        </button>
      </div>
    </form>
  );
}
