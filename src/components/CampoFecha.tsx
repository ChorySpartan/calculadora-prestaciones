import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import { bordes, colores, espaciado, radios, pesosTexto, tamanosTexto } from "@/theme";
import {
  DIAS_SEMANA,
  agregarMeses,
  construirMesCalendario,
  formatearFecha,
  formatearMes,
  obtenerHoyIso,
  parseFechaIso,
} from "@/utils/validaciones";

export interface CampoFechaProps {
  etiqueta: string;
  valor: string | null;
  onChange: (iso: string) => void;
  marcador?: string;
  ayuda?: string;
  error?: string;
  deshabilitado?: boolean;
  minimo?: string;
  maximo?: string;
  accesibilidadEtiqueta?: string;
  testID?: string;
}

interface CursorMes {
  anio: number;
  mes: number;
}

function cursorDesdeValor(valor: string | null): CursorMes {
  if (valor) {
    const partes = parseFechaIso(valor);
    if (partes) {
      return { anio: partes.anio, mes: partes.mes };
    }
  }
  const hoy = parseFechaIso(obtenerHoyIso());
  return {
    anio: hoy?.anio ?? 2026,
    mes: hoy?.mes ?? 1,
  };
}

export function CampoFecha({
  etiqueta,
  valor,
  onChange,
  marcador = "DD / MM / AAAA",
  ayuda,
  error,
  deshabilitado = false,
  minimo,
  maximo,
  accesibilidadEtiqueta,
  testID,
}: CampoFechaProps) {
  const [abierto, setAbierto] = useState(false);
  const [cursor, setCursor] = useState<CursorMes>(() => cursorDesdeValor(valor));
  const valorFormateado = valor ? formatearFecha(valor) : "";
  const mensaje = error ?? ayuda;
  const hoyIso = obtenerHoyIso();

  const abrir = () => {
    if (deshabilitado) {
      return;
    }
    setCursor(cursorDesdeValor(valor));
    setAbierto(true);
  };

  const cerrar = () => setAbierto(false);

  const moverMes = (delta: number) => {
    setCursor((actual) => agregarMeses(actual.anio, actual.mes, delta));
  };

  const moverAnio = (delta: number) => {
    setCursor((actual) => ({ anio: actual.anio + delta, mes: actual.mes }));
  };

  const seleccionar = (iso: string) => {
    onChange(iso);
    setAbierto(false);
  };

  const fueraDeRango = (iso: string): boolean => {
    if (minimo && iso < minimo) {
      return true;
    }
    if (maximo && iso > maximo) {
      return true;
    }
    return false;
  };

  const celdas = construirMesCalendario(cursor.anio, cursor.mes);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <Pressable
        onPress={abrir}
        disabled={deshabilitado}
        testID={testID}
        accessibilityRole="button"
        accessibilityLabel={accesibilidadEtiqueta ?? etiqueta}
        accessibilityHint={mensaje}
        accessibilityState={{ disabled: deshabilitado }}
        style={({ pressed }) => [
          estilos.campo,
          error ? estilos.campoError : null,
          deshabilitado ? estilos.campoDeshabilitado : null,
          pressed && !deshabilitado ? estilos.presionado : null,
        ]}
      >
        <Text
          style={[
            estilos.valor,
            !valorFormateado ? estilos.marcador : null,
            deshabilitado ? estilos.valorDeshabilitado : null,
          ]}
        >
          {valorFormateado || marcador}
        </Text>
        <Text style={estilos.iconoCalendario} accessible={false}>
          ▦
        </Text>
      </Pressable>
      {mensaje ? (
        <Text
          style={[estilos.mensaje, error ? estilos.mensajeError : null]}
          accessibilityRole={error ? "alert" : undefined}
        >
          {mensaje}
        </Text>
      ) : null}

      <Modal
        visible={abierto}
        transparent
        animationType="fade"
        onRequestClose={cerrar}
      >
        <View style={estilos.fondoModal}>
          <View style={estilos.tarjetaModal}>
            <View style={estilos.encabezado}>
              <Pressable
                onPress={() => moverAnio(-1)}
                accessibilityRole="button"
                accessibilityLabel="Año anterior"
                style={estilos.botonNavegacion}
              >
                <Text style={estilos.textoNavegacion}>«</Text>
              </Pressable>
              <Pressable
                onPress={() => moverMes(-1)}
                accessibilityRole="button"
                accessibilityLabel="Mes anterior"
                style={estilos.botonNavegacion}
              >
                <Text style={estilos.textoNavegacion}>‹</Text>
              </Pressable>
              <Text style={estilos.tituloMes}>
                {formatearMes(cursor.anio, cursor.mes)}
              </Text>
              <Pressable
                onPress={() => moverMes(1)}
                accessibilityRole="button"
                accessibilityLabel="Mes siguiente"
                style={estilos.botonNavegacion}
              >
                <Text style={estilos.textoNavegacion}>›</Text>
              </Pressable>
              <Pressable
                onPress={() => moverAnio(1)}
                accessibilityRole="button"
                accessibilityLabel="Año siguiente"
                style={estilos.botonNavegacion}
              >
                <Text style={estilos.textoNavegacion}>»</Text>
              </Pressable>
            </View>

            <View style={estilos.filaSemana}>
              {DIAS_SEMANA.map((dia, indice) => (
                <View key={`${dia}-${indice}`} style={estilos.celdaSemana}>
                  <Text style={estilos.textoSemana}>{dia}</Text>
                </View>
              ))}
            </View>

            <View style={estilos.cuadricula}>
              {celdas.map((celda) => {
                const seleccionada = valor === celda.iso;
                const esHoy = hoyIso === celda.iso;
                const bloqueada = fueraDeRango(celda.iso);
                return (
                  <Pressable
                    key={celda.iso}
                    onPress={() => seleccionar(celda.iso)}
                    disabled={bloqueada}
                    accessibilityRole="button"
                    accessibilityLabel={`Seleccionar ${formatearFecha(celda.iso)}`}
                    accessibilityState={{
                      selected: seleccionada,
                      disabled: bloqueada,
                    }}
                    style={estilos.celdaDia}
                  >
                    <View
                      style={[
                        estilos.interiorDia,
                        esHoy && !seleccionada ? estilos.diaHoy : null,
                        seleccionada ? estilos.diaSeleccionado : null,
                      ]}
                    >
                      <Text
                        style={[
                          estilos.textoDia,
                          !celda.delMes ? estilos.textoDiaOtroMes : null,
                          bloqueada ? estilos.textoDiaBloqueado : null,
                          seleccionada ? estilos.textoDiaSeleccionado : null,
                        ]}
                      >
                        {celda.dia}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>

            <Pressable
              onPress={cerrar}
              accessibilityRole="button"
              accessibilityLabel="Cerrar calendario"
              style={estilos.botonCerrar}
            >
              <Text style={estilos.textoBotonCerrar}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    marginBottom: espaciado.md,
  },
  etiqueta: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  campo: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    borderRadius: radios.campo,
    paddingHorizontal: espaciado.lg,
    paddingVertical: espaciado.sm,
    backgroundColor: colores.tarjeta,
  },
  campoError: {
    borderColor: colores.error,
  },
  campoDeshabilitado: {
    backgroundColor: colores.fondo,
  },
  presionado: {
    opacity: 0.85,
  },
  valor: {
    fontSize: tamanosTexto.cuerpo,
    color: colores.texto,
  },
  marcador: {
    color: colores.textoSuave,
  },
  valorDeshabilitado: {
    color: colores.textoSuave,
  },
  iconoCalendario: {
    marginLeft: espaciado.sm,
    fontSize: 18,
    color: colores.primario,
  },
  mensaje: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  mensajeError: {
    color: colores.error,
  },
  fondoModal: {
    flex: 1,
    justifyContent: "center",
    padding: espaciado.lg,
    backgroundColor: "rgba(20, 32, 43, 0.45)",
  },
  tarjetaModal: {
    borderRadius: radios.tarjeta,
    padding: espaciado.md,
    backgroundColor: colores.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
  },
  encabezado: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: espaciado.sm,
  },
  botonNavegacion: {
    minHeight: 48,
    minWidth: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.campo,
  },
  textoNavegacion: {
    fontSize: 24,
    color: colores.primario,
    fontWeight: pesosTexto.seminegrita,
  },
  tituloMes: {
    flex: 1,
    textAlign: "center",
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.negrita,
    color: colores.texto,
  },
  filaSemana: {
    flexDirection: "row",
    marginBottom: espaciado.xs,
  },
  celdaSemana: {
    width: "14.2857%",
    alignItems: "center",
    paddingVertical: espaciado.xs,
  },
  textoSemana: {
    fontSize: tamanosTexto.auxiliar,
    fontWeight: pesosTexto.seminegrita,
    color: colores.textoSuave,
  },
  cuadricula: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  celdaDia: {
    width: "14.2857%",
    minHeight: 48,
    padding: 2,
  },
  interiorDia: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.campo,
  },
  diaHoy: {
    borderWidth: bordes.fino,
    borderColor: colores.primario,
  },
  diaSeleccionado: {
    backgroundColor: colores.primario,
  },
  textoDia: {
    fontSize: tamanosTexto.etiqueta,
    color: colores.texto,
  },
  textoDiaOtroMes: {
    color: colores.textoSuave,
  },
  textoDiaBloqueado: {
    color: colores.deshabilitado,
  },
  textoDiaSeleccionado: {
    color: colores.textoPrimario,
    fontWeight: pesosTexto.negrita,
  },
  botonCerrar: {
    marginTop: espaciado.sm,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.boton,
    backgroundColor: colores.primarioSuave,
  },
  textoBotonCerrar: {
    fontSize: tamanosTexto.boton,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
});
