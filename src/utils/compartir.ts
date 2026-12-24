import { Share } from "react-native";

export type EstadoCompartir = "compartido" | "cancelado" | "error";

export async function compartirTexto(
  mensaje: string,
  titulo?: string,
): Promise<EstadoCompartir> {
  try {
    const resultado = titulo
      ? await Share.share({ message: mensaje, title: titulo })
      : await Share.share({ message: mensaje });
    if (resultado.action === Share.dismissedAction) {
      return "cancelado";
    }
    return "compartido";
  } catch {
    return "error";
  }
}
