import React from "react";
import { AlunoShell } from "@/src/features/aluno/AlunoShell";
import { AlunoBaseProps } from "@/src/types/aluno";

export default function AlunoApp(props: AlunoBaseProps) {
  return <AlunoShell {...props} />;
}