import { useMemo, useState } from "react";
import { fetchAtividadesAluno } from "@/src/services/atividadesService";
import {
  Atividade,
  ATIVIDADES_EXEMPLO,
  FiltroAtividade,
  StatusAtividade,
} from "@/src/types/atividade";

export function useAtividades(authToken?: string | null) {
  const [filtro, setFiltro] = useState<FiltroAtividade>("todas");
  const [atividades, setAtividades] = useState<Atividade[]>(ATIVIDADES_EXEMPLO);
  const [erro, setErro] = useState("");

  const atividadesFiltradas = useMemo(() => {
    if (filtro === "aFazer") {
      return atividades.filter((a) => a.status === "aFazer");
    }
    if (filtro === "concluidas") {
      return atividades.filter((a) => a.status === "concluida");
    }
    return atividades;
  }, [filtro, atividades]);

  const totalPendentes = useMemo(
    () => atividades.filter((a) => a.status !== "concluida").length,
    [atividades]
  );

  async function carregarAtividades() {
    setErro("");
    try {
      const listaApi = await fetchAtividadesAluno(authToken);
      if (listaApi.length > 0) {
        setAtividades(listaApi);
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      const isNetworkError =
        msg.includes("Network request failed") || msg.includes("Failed to fetch");

      setErro(isNetworkError ? "Não foi possível conectar ao servidor." : msg);
    }
  }

  function alternarConclusao(id: string) {
    setAtividades((atual) =>
      atual.map((atividade) => {
        if (atividade.id !== id) return atividade;

        const estaConcluida = atividade.status === "concluida";
        return {
          ...atividade,
          status: (estaConcluida ? "aFazer" : "concluida") as StatusAtividade,
          progresso: estaConcluida ? 0.5 : 1,
        };
      })
    );
  }

  return {
    filtro,
    setFiltro,
    atividadesFiltradas,
    totalPendentes,
    erro,
    carregarAtividades,
    alternarConclusao,
  };
}