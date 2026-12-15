export type AlunoTab = "turmas" | "atividades" | "notas";

export interface AlunoBaseProps {
  userName?: string;
  authToken?: string | null;
  onLogout?: () => void;
}