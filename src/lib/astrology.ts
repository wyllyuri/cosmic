export type Element = "Fogo" | "Terra" | "Ar" | "Água";

export interface Signo {
  nome: string;
  inicia_mes: number;
  inicia_dia: number;
  termina_mes: number;
  termina_dia: number;
  elemento: Element;
}

export const SIGNOS: Signo[] = [
  { nome: "Capricórnio", inicia_mes: 12, inicia_dia: 22, termina_mes: 1, termina_dia: 19, elemento: "Terra" },
  { nome: "Aquário", inicia_mes: 1, inicia_dia: 20, termina_mes: 2, termina_dia: 18, elemento: "Ar" },
  { nome: "Peixes", inicia_mes: 2, inicia_dia: 19, termina_mes: 3, termina_dia: 20, elemento: "Água" },
  { nome: "Áries", inicia_mes: 3, inicia_dia: 21, termina_mes: 4, termina_dia: 19, elemento: "Fogo" },
  { nome: "Touro", inicia_mes: 4, inicia_dia: 20, termina_mes: 5, termina_dia: 20, elemento: "Terra" },
  { nome: "Gêmeos", inicia_mes: 5, inicia_dia: 21, termina_mes: 6, termina_dia: 20, elemento: "Ar" },
  { nome: "Câncer", inicia_mes: 6, inicia_dia: 21, termina_mes: 7, termina_dia: 22, elemento: "Água" },
  { nome: "Leão", inicia_mes: 7, inicia_dia: 23, termina_mes: 8, termina_dia: 22, elemento: "Fogo" },
  { nome: "Virgem", inicia_mes: 8, inicia_dia: 23, termina_mes: 9, termina_dia: 22, elemento: "Terra" },
  { nome: "Libra", inicia_mes: 9, inicia_dia: 23, termina_mes: 10, termina_dia: 22, elemento: "Ar" },
  { nome: "Escorpião", inicia_mes: 10, inicia_dia: 23, termina_mes: 11, termina_dia: 21, elemento: "Água" },
  { nome: "Sagitário", inicia_mes: 11, inicia_dia: 22, termina_mes: 12, termina_dia: 21, elemento: "Fogo" },
];

export function descobreSigno(dia: number, mes: number): Signo {
  for (const sig of SIGNOS) {
    if ((mes === sig.inicia_mes && dia >= sig.inicia_dia) ||
        (mes === sig.termina_mes && dia <= sig.termina_dia)) {
      return sig;
    }
  }
  return SIGNOS[0]; // Fallback Capricórnio / Ano Novo
}

export function calculaCompatibilidade(sig1: Signo, sig2: Signo): { score: number, msg: string } {
  const elem1 = sig1.elemento;
  const elem2 = sig2.elemento;
  
  if (elem1 === elem2) {
    return { score: 95, msg: `Ótima sintonia! Como são ambos de ${elem1}, vocês se entendem naturalmente.` };
  }
  
  const se_dao_bem = [["Fogo", "Ar"], ["Ar", "Fogo"], ["Terra", "Água"], ["Água", "Terra"]];
  
  for (const [e1, e2] of se_dao_bem) {
    if (elem1 === e1 && elem2 === e2) {
      return { score: 85, msg: `Muito compatíveis! O ${elem1} alimenta o ${elem2} (e vice-versa), gerando muita troca.` };
    }
  }
  
  if (
    (["Fogo", "Terra"].includes(elem1) && ["Terra", "Fogo"].includes(elem2)) ||
    (["Ar", "Água"].includes(elem1) && ["Água", "Ar"].includes(elem2))
  ) {
    return { score: 50, msg: "Vocês são muito diferentes, exigirá muita paciência e compreensão mútua." };
  }
      
  return { score: 70, msg: "Existe atração, mas também desafios. O equilíbrio é a chave!" };
}
