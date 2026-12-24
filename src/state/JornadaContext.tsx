import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import type { Jornada } from "@/domain/tipos";

export interface JornadaContextValue {
  jornada: Jornada;
  setJornada: (jornada: Jornada) => void;
}

const JornadaContext = createContext<JornadaContextValue | null>(null);

export interface JornadaProviderProps {
  children: ReactNode;
  jornadaInicial?: Jornada;
}

export function JornadaProvider({
  children,
  jornadaInicial = "diurna",
}: JornadaProviderProps) {
  const [jornada, setJornada] = useState<Jornada>(jornadaInicial);
  const valor = useMemo(() => ({ jornada, setJornada }), [jornada]);

  return (
    <JornadaContext.Provider value={valor}>{children}</JornadaContext.Provider>
  );
}

export function useJornada(): JornadaContextValue {
  const contexto = useContext(JornadaContext);
  if (!contexto) {
    throw new Error("useJornada debe usarse dentro de JornadaProvider");
  }
  return contexto;
}
