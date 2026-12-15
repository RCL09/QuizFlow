export type FiltroAtividade = "todas" | "aFazer" | "concluidas";
export type StatusAtividade = "aFazer" | "pendente" | "concluida";

export interface Atividade {
  id: string;
  titulo: string;
  turma: string;
  prazo: string;
  status: StatusAtividade;
  progresso: number; // 0 a 1
  icone: string;
  cor: string;
  corClara: string;
}

export const ESTILO_STATUS: Record<
  StatusAtividade,
  { label: string; bg: string; color: string }
> = {
  aFazer: { label: "A fazer", bg: "#DDE3FB", color: "#2E3A6B" },
  pendente: { label: "Pendente", bg: "#FBE7C6", color: "#8A5A0B" },
  concluida: { label: "Concluída", bg: "#BFEBCB", color: "#1E6B3A" },
};

export const ATIVIDADES_EXEMPLO: Atividade[] = [
  {
    id: "1",
    titulo: "Atividade de História",
    turma: "Turma A",
    prazo: "Entrega: 15/10",
    status: "aFazer",
    progresso: 0.5,
    icone: "📓",
    cor: "#C084FC",
    corClara: "#F3E4FE",
  },
  {
    id: "2",
    titulo: "Exercício de Frações",
    turma: "Turma B",
    prazo: "Vence hoje",
    status: "aFazer",
    progresso: 0.32,
    icone: "🧮",
    cor: "#60A5FA",
    corClara: "#DBE9FE",
  },
  {
    id: "3",
    titulo: "Leitura de Português",
    turma: "Turma B",
    prazo: "Vence hoje",
    status: "pendente",
    progresso: 0.22,
    icone: "📖",
    cor: "#FBBF24",
    corClara: "#FDF3D9",
  },
  {
    id: "4",
    titulo: "Questionário de Ciências",
    turma: "Turma B",
    prazo: "Vence hoje",
    status: "concluida",
    progresso: 1,
    icone: "🔬",
    cor: "#4ADE80",
    corClara: "#E0F8E7",
  },
];