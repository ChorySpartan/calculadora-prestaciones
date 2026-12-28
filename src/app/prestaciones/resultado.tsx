import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import { Aviso, BotonCompartir, FilaResultado } from "@/components";
import { TEXTOS_COMPARTIR } from "@/content/compartir";
import {
  ETIQUETAS_JORNADA,
  ETIQUETAS_TIPO_TERMINACION,
  TEXTOS_RESULTADO,
} from "@/content/prestaciones";
import {
  calcularPrestaciones,
  type EntradaPrestaciones,
  type ResultadoPrestaciones,
} from "@/domain/prestaciones";
import type { Jornada, TipoTerminacion } from "@/domain/tipos";
import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";
import { formatoMoneda } from "@/utils/formatoMoneda";
import { normalizarDevengadoA6 } from "@/utils/adaptadorDevengado";
import { parseFechaIso } from "@/utils/validaciones";
import { construirTextoCompartirPrestaciones } from "@/utils/compartirResultado";

const TIPOS_TERMINACION: readonly TipoTerminacion[] = [
  "mutuo_consentimiento",
  "despido_justificado",
  "despido_injustificado",
  "despido_indirecto",
  "renuncia_voluntaria",
  "causas_externas",
];

const JORNADAS: readonly Jornada[] = ["diurna", "mixta", "nocturna"];

type Parametros = Record<string, string | string[] | undefined>;

interface CargaResultado {
  entrada?: EntradaPrestaciones;
  resultado?: ResultadoPrestaciones;
  error?: string;
}

function primerValor(valor: string | string[] | undefined): string {
  if (Array.isArray(valor)) {
    return valor[0] ?? "";
  }
  return valor ?? "";
}

function esTipoTerminacion(valor: string): valor is TipoTerminacion {
  return (TIPOS_TERMINACION as readonly string[]).includes(valor);
}

function esJornada(valor: string): valor is Jornada {
  return (JORNADAS as readonly string[]).includes(valor);
}

function parsearIncluir(
  texto: string,
): EntradaPrestaciones["incluir"] | null {
  try {
    const dato: unknown = JSON.parse(texto);
    if (!dato || typeof dato !== "object") {
      return null;
    }
    const objeto = dato as Record<string, unknown>;
    const claves = [
      "indemnizacion",
      "bono14",
      "aguinaldo",
      "vacaciones",
      "horasExtras",
    ] as const;
    if (!claves.every((clave) => typeof objeto[clave] === "boolean")) {
      return null;
    }
    return {
      indemnizacion: objeto.indemnizacion === true,
      bono14: objeto.bono14 === true,
      aguinaldo: objeto.aguinaldo === true,
      vacaciones: objeto.vacaciones === true,
      horasExtras: objeto.horasExtras === true,
    };
  } catch {
    return null;
  }
}

function construirCarga(params: Parametros): CargaResultado {
  const fechaInicio = primerValor(params.fechaInicio);
  const fechaFin = primerValor(params.fechaFin);
  const tipoValor = primerValor(params.tipoTerminacion);
  const jornadaValor = primerValor(params.jornada);
  const devengadoTexto = primerValor(params.devengado);
  const incluir = parsearIncluir(primerValor(params.incluir));

  if (!fechaInicio || !fechaFin || !esTipoTerminacion(tipoValor)) {
    return { error: TEXTOS_RESULTADO.errorCarga };
  }
  if (!esJornada(jornadaValor) || !incluir) {
    return { error: TEXTOS_RESULTADO.errorCarga };
  }

  if (devengadoTexto.trim() === "") {
    return { error: TEXTOS_RESULTADO.errorCarga };
  }
  const valoresDevengado = devengadoTexto.split(",").map((valor) => Number(valor));
  let devengado: number[];
  try {
    devengado = normalizarDevengadoA6(valoresDevengado);
  } catch {
    return { error: TEXTOS_RESULTADO.errorCarga };
  }

  const salarioOrdinario = Number(primerValor(params.salarioOrdinario));
  const promedioTexto = primerValor(params.promedioVacaciones);
  const promedioVacaciones =
    promedioTexto === "" ? null : Number(promedioTexto);
  const periodosPendientes = Number(primerValor(params.periodosPendientes));
  const diasAnteriores = Number(primerValor(params.diasAnteriores));
  const diasGozadosEnCurso = Number(primerValor(params.diasGozadosEnCurso));
  const horasExtras = Number(primerValor(params.horasExtras));

  const numeros = [
    salarioOrdinario,
    periodosPendientes,
    diasAnteriores,
    diasGozadosEnCurso,
    horasExtras,
  ];
  if (
    numeros.some((valor) => !Number.isFinite(valor)) ||
    (promedioVacaciones !== null && !Number.isFinite(promedioVacaciones))
  ) {
    return { error: TEXTOS_RESULTADO.errorCarga };
  }

  const entrada: EntradaPrestaciones = {
    fechaInicio,
    fechaFin,
    tipoTerminacion: tipoValor,
    jornada: jornadaValor,
    devengado,
    salarioOrdinario,
    promedioVacaciones,
    periodosPendientes,
    diasAnteriores,
    diasGozadosEnCurso,
    horasExtras,
    forzarIndemnizacion: primerValor(params.forzarIndemnizacion) === "1",
    incluir,
  };

  try {
    return { entrada, resultado: calcularPrestaciones(entrada) };
  } catch {
    return { error: TEXTOS_RESULTADO.errorCarga };
  }
}

function formatearFechaCorta(iso: string): string {
  const partes = parseFechaIso(iso);
  if (!partes) {
    return "";
  }
  const dd = String(partes.dia).padStart(2, "0");
  const mm = String(partes.mes).padStart(2, "0");
  return `${dd}/${mm}/${partes.anio}`;
}

function FilaResumen({
  etiqueta,
  valor,
}: {
  etiqueta: string;
  valor: string;
}) {
  return (
    <View style={estilos.filaResumen}>
      <Text style={estilos.etiquetaResumen}>{etiqueta}</Text>
      <Text style={estilos.valorResumen}>{valor}</Text>
    </View>
  );
}

function FilaInformativa({
  etiqueta,
  monto,
}: {
  etiqueta: string;
  monto: number;
}) {
  const montoFormateado = formatoMoneda(monto);
  return (
    <View
      style={estilos.filaInformativa}
      accessible
      accessibilityLabel={`${etiqueta}: ${montoFormateado}`}
    >
      <Text style={estilos.etiquetaInformativa}>{etiqueta}</Text>
      <Text style={estilos.montoInformativo}>{montoFormateado}</Text>
    </View>
  );
}

export default function ResultadoPrestacionesScreen() {
  const params = useLocalSearchParams();
  const carga = construirCarga(params as Parametros);
  const [errorCompartir, setErrorCompartir] = useState(false);

  const volver = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/prestaciones");
    }
  };

  return (
    <SafeAreaView style={estilos.pantalla} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={estilos.contenido}
        showsVerticalScrollIndicator={false}
      >
        <View style={estilos.filaSuperior}>
          <Pressable
            onPress={volver}
            accessibilityRole="link"
            accessibilityLabel="Volver a Prestaciones"
            style={estilos.volver}
          >
            <Text style={estilos.textoVolver}>{TEXTOS_RESULTADO.volver}</Text>
          </Pressable>
          <BotonCompartir
            mensaje={() =>
              carga.entrada && carga.resultado
                ? construirTextoCompartirPrestaciones(
                    carga.entrada,
                    carga.resultado,
                  )
                : ""
            }
            etiquetaAccesibilidad={TEXTOS_COMPARTIR.etiquetaCompartir}
            onError={() => setErrorCompartir(true)}
            deshabilitado={!carga.entrada || !carga.resultado}
            testID="compartir-resultado"
          />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {TEXTOS_RESULTADO.titulo}
        </Text>

        {errorCompartir ? (
          <Aviso
            variante="error"
            texto={TEXTOS_COMPARTIR.error}
            estilo={estilos.avisoCompartir}
          />
        ) : null}

        {carga.resultado && carga.entrada ? (
          <ContenidoResultado entrada={carga.entrada} resultado={carga.resultado} />
        ) : (
          <Aviso variante="error" texto={TEXTOS_RESULTADO.errorCarga} />
        )}
      </ScrollView>

      <BannerAd testID="banner-resultado" />
    </SafeAreaView>
  );
}

function ContenidoResultado({
  entrada,
  resultado,
}: {
  entrada: EntradaPrestaciones;
  resultado: ResultadoPrestaciones;
}) {
  const rangoFechas = `${formatearFechaCorta(entrada.fechaInicio)} – ${formatearFechaCorta(entrada.fechaFin)}`;

  return (
    <>
      <View style={estilos.tarjeta}>
        <Text style={estilos.tituloTarjeta}>
          {TEXTOS_RESULTADO.resumenTitulo}
        </Text>
        <FilaResumen
          etiqueta={TEXTOS_RESULTADO.fechasContrato}
          valor={rangoFechas}
        />
        <FilaResumen
          etiqueta={TEXTOS_RESULTADO.terminacion}
          valor={ETIQUETAS_TIPO_TERMINACION[entrada.tipoTerminacion]}
        />
        <FilaResumen
          etiqueta={TEXTOS_RESULTADO.jornada}
          valor={ETIQUETAS_JORNADA[entrada.jornada]}
        />
        <FilaResumen
          etiqueta={TEXTOS_RESULTADO.promedioSeis}
          valor={formatoMoneda(resultado.indemnizacion.promedio)}
        />
        <Text style={estilos.legalResumen}>
          {TEXTOS_RESULTADO.avisoLegal}
        </Text>
      </View>

      <View style={estilos.tarjeta}>
        <Text style={estilos.tituloTarjeta}>
          {TEXTOS_RESULTADO.desgloseTitulo}
        </Text>

        <FilaResultado
          etiqueta={TEXTOS_RESULTADO.indemnizacion}
          monto={resultado.indemnizacion.total}
          conSeparador={false}
          testID="resultado-indemnizacion"
        />
        <View style={estilos.subfilas}>
          <FilaInformativa
            etiqueta={TEXTOS_RESULTADO.indemnizacionBase}
            monto={resultado.indemnizacion.base}
          />
          <FilaInformativa
            etiqueta={TEXTOS_RESULTADO.indemnizacionBono14}
            monto={resultado.indemnizacion.bono14}
          />
          <FilaInformativa
            etiqueta={TEXTOS_RESULTADO.indemnizacionAguinaldo}
            monto={resultado.indemnizacion.aguinaldo}
          />
        </View>

        <FilaResultado
          etiqueta={TEXTOS_RESULTADO.bono14}
          monto={resultado.bono14.total}
          testID="resultado-bono14"
        />
        <FilaResultado
          etiqueta={TEXTOS_RESULTADO.aguinaldo}
          monto={resultado.aguinaldo.total}
          testID="resultado-aguinaldo"
        />
        <FilaResultado
          etiqueta={TEXTOS_RESULTADO.vacaciones}
          monto={resultado.vacaciones.total}
          testID="resultado-vacaciones"
        />
        <FilaResultado
          etiqueta={TEXTOS_RESULTADO.horasExtras}
          monto={resultado.horasExtras.total}
          testID="resultado-horas-extras"
        />
        <FilaResultado
          etiqueta={TEXTOS_RESULTADO.total}
          monto={resultado.total}
          esTotal
          testID="resultado-total"
        />
      </View>

      {!resultado.indemnizacion.aplica ? (
        <Aviso
          texto={resultado.indemnizacion.motivo}
          estilo={estilos.aviso}
        />
      ) : null}

      {resultado.vacaciones.aviso ? (
        <Aviso
          variante="error"
          texto={resultado.vacaciones.aviso}
          estilo={estilos.aviso}
        />
      ) : null}

      <Text style={estilos.legalFinal}>{TEXTOS_RESULTADO.avisoLegal}</Text>
    </>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    paddingHorizontal: dimensiones.margenLateral,
    paddingTop: espaciado.lg,
    paddingBottom: espaciado.xxxl,
  },
  filaSuperior: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  avisoCompartir: {
    marginBottom: espaciado.md,
  },
  volver: {
    minHeight: 48,
    alignSelf: "flex-start",
    justifyContent: "center",
    paddingRight: espaciado.md,
  },
  textoVolver: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  titulo: {
    marginTop: espaciado.sm,
    marginBottom: espaciado.lg,
    fontSize: tamanosTexto.titulo,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  tarjeta: {
    padding: espaciado.lg,
    marginBottom: espaciado.lg,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tituloTarjeta: {
    marginBottom: espaciado.md,
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  filaResumen: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: espaciado.sm,
  },
  etiquetaResumen: {
    flex: 1,
    marginRight: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    color: colores.textoSuave,
  },
  valorResumen: {
    flex: 1.3,
    textAlign: "right",
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  legalResumen: {
    marginTop: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
  subfilas: {
    paddingLeft: espaciado.sm,
    paddingBottom: espaciado.xs,
    marginBottom: espaciado.xs,
    borderBottomWidth: bordes.fino,
    borderBottomColor: colores.borde,
  },
  filaInformativa: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 3,
  },
  etiquetaInformativa: {
    flex: 1,
    marginRight: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  montoInformativo: {
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.medio,
    color: colores.texto,
  },
  aviso: {
    marginBottom: espaciado.md,
  },
  legalFinal: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
    textAlign: "center",
  },
});
