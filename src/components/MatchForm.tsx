"use client";

import { useState } from "react";
import { User, Calendar } from "lucide-react";

export type PersonData = { name: string; day: string; month: string };

interface MatchFormProps {
  onCalculate: (p1: PersonData, p2: PersonData) => void;
}

const InputRow = ({ label, data, setData }: { label: string, data: PersonData, setData: (d: PersonData) => void }) => (
  <div className="flex flex-col gap-3 p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 shadow-lg">
    <h3 className="font-semibold text-[--color-primary] flex items-center gap-2">
      <User size={18} /> {label}
    </h3>
    <input 
      type="text" 
      placeholder="Nome"
      className="w-full bg-black/40 border border-white/10 rounded-lg p-3 outline-none focus:border-[--color-primary] text-white"
      value={data.name}
      onChange={(e) => setData({...data, name: e.target.value})}
      required
    />
    <div className="flex gap-3">
      <div className="flex-1 relative">
        <Calendar className="absolute left-3 top-3 text-white/40" size={16} />
        <input 
          type="number" 
          placeholder="Dia"
          min="1" max="31"
          className="w-full bg-black/40 border border-white/10 rounded-lg p-3 pl-10 outline-none focus:border-[--color-primary] text-white"
          value={data.day}
          onChange={(e) => setData({...data, day: e.target.value})}
          required
        />
      </div>
      <div className="flex-1 relative">
        <Calendar className="absolute left-3 top-3 text-white/40" size={16} />
        <input 
          type="number" 
          placeholder="Mês"
          min="1" max="12"
          className="w-full bg-black/40 border border-white/10 rounded-lg p-3 pl-10 outline-none focus:border-[--color-primary] text-white"
          value={data.month}
          onChange={(e) => setData({...data, month: e.target.value})}
          required
        />
      </div>
    </div>
  </div>
);

export default function MatchForm({ onCalculate }: MatchFormProps) {
  const [p1, setP1] = useState<PersonData>({ name: "", day: "", month: "" });
  const [p2, setP2] = useState<PersonData>({ name: "", day: "", month: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if(p1.name && p1.day && p1.month && p2.name && p2.day && p2.month) {
      onCalculate(p1, p2);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md mx-auto flex flex-col gap-6 z-10">
      <InputRow label="Pessoa 1 (Você)" data={p1} setData={setP1} />
      <InputRow label="Pessoa 2 (Crush)" data={p2} setData={setP2} />
      
      <button 
        type="submit"
        className="mt-4 px-8 py-4 rounded-full bg-[--color-primary] text-white font-bold text-lg hover:bg-[--color-primary-dark] transition-all duration-300 glow-primary active:scale-95 text-center flex justify-center w-full cursor-pointer"
      >
        Descobrir Sintonia
      </button>
    </form>
  );
}
