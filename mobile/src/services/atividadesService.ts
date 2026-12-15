import { Atividade } from "@/src/types/atividade";

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000";

export async function fetchAtividadesAluno(
  authToken?: string | null
): Promise<Atividade[]> {
  const response = await fetch(`${API_BASE_URL}/api/aluno/atividades`, {
    headers: authToken ? { Authorization: `Bearer ${authToken}` } : undefined,
  });

  if (!response.ok) {
    throw new Error("Não foi possível carregar as atividades.");
  }

  const data = await response.json();
  return Array.isArray(data?.atividades) ? data.atividades : [];
}