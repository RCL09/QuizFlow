import React from "react";
import { AtividadesView } from "@/src/features/aluno/atividades/AtividadesView";
import { AlunoBaseProps } from "@/src/types/aluno";

export default function AtividadesScreen(props: AlunoBaseProps) {
  return <AtividadesView {...props} />;
}