import { TEXTOS_CONTACTO } from "@/content/informativas";

export interface DatosCorreoContacto {
  nombre: string;
  correo: string;
  mensaje: string;
}

export function construirCuerpoContacto({
  nombre,
  correo,
  mensaje,
}: DatosCorreoContacto): string {
  const lineas: string[] = [];
  const nombreLimpio = nombre.trim();
  const correoLimpio = correo.trim();

  if (nombreLimpio !== "") {
    lineas.push(`Nombre: ${nombreLimpio}`);
  }
  if (correoLimpio !== "") {
    lineas.push(`Correo: ${correoLimpio}`);
  }
  if (lineas.length > 0) {
    lineas.push("");
  }
  lineas.push(mensaje.trim());

  return lineas.join("\n");
}

export function construirUrlCorreoContacto(
  destino: string,
  datos: DatosCorreoContacto,
): string {
  const asunto = encodeURIComponent(TEXTOS_CONTACTO.asuntoCorreo);
  const cuerpo = encodeURIComponent(construirCuerpoContacto(datos));
  return `mailto:${destino.trim()}?subject=${asunto}&body=${cuerpo}`;
}
