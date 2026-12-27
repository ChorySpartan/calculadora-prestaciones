import { router } from "expo-router";
import { useMemo, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  type ScrollViewInstance,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import {
  Aviso,
  BotonCompartir,
  BotonPrincipal,
  CampoFecha,
  CampoMoneda,
  CampoNumero,
  CasillaVerificacion,
  FilaSelector,
  SelectorModal,
} from "@/components";
import { PARAMETROS } from "@/config/parametros";
import {
  ETIQUETAS_JORNADA,
  OPCIONES_JORNADA,
  OPCIONES_TIPO_TERMINACION,
  TEXTOS_PRESTACIONES,
} from "@/content/prestaciones";
import { anosMesesDias, diasInclusivos } from "@/domain/fechas";
import { horasDeJornada } from "@/domain/jornada";
import {
  aplicaIndemnizacion,
  reglaIndemnizacion,
} from "@/domain/reglasTerminacion";
import type { TipoTerminacion } from "@/domain/tipos";
import { calcularVacaciones } from "@/domain/vacaciones";
import { useJornada } from "@/state/JornadaContext";
import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";
import { parsearMonto } from "@/utils/validaciones";

interface IncluirConceptos {
  indemnizacion: boolean;
  bono14: boolean;
  aguinaldo: boolean;
  vacaciones: boolean;
  horasExtras: boolean;
}

const INCLUIR_INICIAL: IncluirConceptos = {
  indemnizacion: true,
  bono14: true,
  aguinaldo: true,
  vacaciones: true,
  horasExtras: false,
};

function parsearNumero(texto: string): number | null {
  const limpio = texto.trim().replace(/,/g, "");
  if (limpio === "" || !/^\d+(\.\d+)?$/.test(limpio)) {
    return null;
  }
  const valor = Number(limpio);
  return Number.isFinite(valor) ? valor : null;
}

function formatearDias(valor: number): string {
  return valor.toFixed(2);
}

export default function PrestacionesScreen() {
  const { jornada, setJornada } = useJornada();

  const [fechaInicio, setFechaInicio] = useState<string | null>(null);
  const [fechaFin, setFechaFin] = useState<string | null>(null);
  const [tipoTerminacion, setTipoTerminacion] = useState<TipoTerminacion | null>(
    null,
  );
  const [devengado, setDevengado] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [salariosTocado, setSalariosTocado] = useState(false);
  const [salarioOrdinario, setSalarioOrdinario] = useState("");
  const [salarioTocado, setSalarioTocado] = useState(false);
  const [promedioVacaciones, setPromedioVacaciones] = useState("");
  const [periodosPendientes, setPeriodosPendientes] = useState(0);
  const [diasAnteriores, setDiasAnteriores] = useState("0");
  const [diasGozados, setDiasGozados] = useState("0");
  const [horasExtras, setHorasExtras] = useState("0");
  const [incluir, setIncluir] = useState<IncluirConceptos>(INCLUIR_INICIAL);

  const [modalTipo, setModalTipo] = useState(false);
  const [modalJornada, setModalJornada] = useState(false);
  const [modalSalarios, setModalSalarios] = useState(false);
  const [modalPeriodos, setModalPeriodos] = useState(false);
  const scrollSalariosRef = useRef<ScrollViewInstance>(null);

  const enfocarSalario = (indice: number) => {
    if (indice >= 4) {
      scrollSalariosRef.current?.scrollToEnd({ animated: true });
      return;
    }
    scrollSalariosRef.current?.scrollTo({
      y: Math.max(0, indice * 92 - espaciado.lg),
      animated: true,
    });
  };

  const tiempo = useMemo(() => {
    if (!fechaInicio || !fechaFin) {
      return null;
    }
    try {
      const desglose = anosMesesDias(fechaInicio, fechaFin);
      const diasTotales = diasInclusivos(fechaInicio, fechaFin);
      return { ...desglose, diasTotales };
    } catch {
      return null;
    }
  }, [fechaInicio, fechaFin]);

  const errorRango =
    fechaInicio && fechaFin && !tiempo
      ? TEXTOS_PRESTACIONES.errorFechaFin
      : undefined;

  const salariosNumeros = useMemo(
    () => devengado.map((valor) => parsearMonto(valor)),
    [devengado],
  );
  const salariosValidos = salariosNumeros.filter(
    (valor): valor is number => valor !== null && valor > 0,
  );
  const salariosCompletos = salariosValidos.length === 6;
  const errorSalarios =
    salariosTocado && !salariosCompletos
      ? TEXTOS_PRESTACIONES.errorSalarios
      : undefined;

  const salarioMonto = parsearMonto(salarioOrdinario);
  const salarioValido = salarioMonto !== null && salarioMonto > 0;
  const errorSalario =
    salarioTocado && !salarioValido
      ? TEXTOS_PRESTACIONES.errorSalarioOrdinario
      : undefined;

  const promedioTexto = promedioVacaciones.trim();
  const promedioMonto =
    promedioTexto === "" ? null : parsearMonto(promedioVacaciones);
  const promedioValido =
    promedioTexto === "" || (promedioMonto !== null && promedioMonto > 0);
  const errorPromedio =
    promedioTexto !== "" && !promedioValido
      ? TEXTOS_PRESTACIONES.errorPromedio
      : undefined;

  const diasAnterioresNum = parsearNumero(diasAnteriores);
  const diasGozadosNum = parsearNumero(diasGozados);
  const diasAnterioresValido = diasAnterioresNum !== null;
  const diasGozadosValido = diasGozadosNum !== null;
  const horasNum = parsearNumero(horasExtras);
  const horasValidas = horasNum !== null && horasNum > 0;

  const maxPeriodos = tiempo
    ? Math.min(PARAMETROS.maxPeriodosVacaciones, tiempo.anos)
    : PARAMETROS.maxPeriodosVacaciones;
  const errorPeriodos =
    incluir.vacaciones && tiempo && periodosPendientes > maxPeriodos
      ? `Los períodos pendientes no pueden superar ${maxPeriodos} (mínimo entre ${PARAMETROS.maxPeriodosVacaciones} y los años completos laborados).`
      : undefined;
  const errorDiasAnteriores =
    incluir.vacaciones && !diasAnterioresValido
      ? TEXTOS_PRESTACIONES.errorDias
      : undefined;
  const errorDiasGozados =
    incluir.vacaciones && !diasGozadosValido
      ? TEXTOS_PRESTACIONES.errorDias
      : undefined;
  const errorHoras =
    incluir.horasExtras && !horasValidas
      ? TEXTOS_PRESTACIONES.errorHoras
      : undefined;

  const previewGenerados = useMemo(() => {
    if (!tiempo) {
      return null;
    }
    try {
      return calcularVacaciones({
        meses: tiempo.meses,
        dias: tiempo.dias,
        periodosPendientes: 0,
        diasAnteriores: 0,
        diasGozadosEnCurso: 0,
        promedio: 1,
        anosCompletos: tiempo.anos,
      }).generadosEnCurso;
    } catch {
      return null;
    }
  }, [tiempo]);

  const previewVacaciones = useMemo(() => {
    if (!tiempo) {
      return null;
    }
    try {
      return calcularVacaciones({
        meses: tiempo.meses,
        dias: tiempo.dias,
        periodosPendientes,
        diasAnteriores: diasAnterioresNum ?? 0,
        diasGozadosEnCurso: diasGozadosNum ?? 0,
        promedio: promedioMonto !== null && promedioMonto > 0 ? promedioMonto : 1,
        anosCompletos: tiempo.anos,
      });
    } catch {
      return null;
    }
  }, [
    tiempo,
    periodosPendientes,
    diasAnterioresNum,
    diasGozadosNum,
    promedioMonto,
  ]);

  const regla = tipoTerminacion ? reglaIndemnizacion(tipoTerminacion) : null;
  const enPeriodoPrueba =
    tiempo !== null && tiempo.diasTotales < PARAMETROS.periodoPruebaDias;
  const indemnizacionBloqueada =
    tipoTerminacion !== null &&
    (regla?.regla === "no" || enPeriodoPrueba);

  const motivoIndemnizacion = useMemo(() => {
    if (!tipoTerminacion) {
      return undefined;
    }
    if (indemnizacionBloqueada) {
      const dias = tiempo?.diasTotales ?? PARAMETROS.periodoPruebaDias;
      return aplicaIndemnizacion(tipoTerminacion, dias, false).motivo;
    }
    if (regla?.regla === "criterio") {
      return regla.motivo;
    }
    return undefined;
  }, [tipoTerminacion, indemnizacionBloqueada, tiempo, regla]);

  const indemnizacionMarcada = indemnizacionBloqueada
    ? false
    : incluir.indemnizacion;
  const incluirEfectivo: IncluirConceptos = {
    ...incluir,
    indemnizacion: indemnizacionMarcada,
  };

  const algunConcepto = Object.values(incluirEfectivo).some(Boolean);
  const errorConceptos = algunConcepto
    ? undefined
    : TEXTOS_PRESTACIONES.errorConceptos;

  const erroresVisibles = [
    errorRango,
    errorSalarios,
    errorSalario,
    errorPromedio,
    errorPeriodos,
    errorDiasAnteriores,
    errorDiasGozados,
    errorHoras,
    errorConceptos,
  ].filter((mensaje): mensaje is string => Boolean(mensaje));
  const numeroErrores = erroresVisibles.length;

  const formularioValido =
    Boolean(fechaInicio && fechaFin && tiempo) &&
    tipoTerminacion !== null &&
    salariosCompletos &&
    salarioValido &&
    promedioValido &&
    (!incluir.vacaciones ||
      (periodosPendientes <= maxPeriodos &&
        diasAnterioresValido &&
        diasGozadosValido)) &&
    (!incluir.horasExtras || horasValidas) &&
    !errorConceptos &&
    !(indemnizacionMarcada && indemnizacionBloqueada);

  const actualizarSalario = (indice: number, texto: string) => {
    setDevengado((previo) =>
      previo.map((valor, posicion) => (posicion === indice ? texto : valor)),
    );
  };

  const cerrarModalSalarios = () => {
    if (devengado.some((valor) => valor.trim() !== "")) {
      setSalariosTocado(true);
    }
    setModalSalarios(false);
  };

  const volverAlMenu = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const calcular = () => {
    if (
      !formularioValido ||
      !fechaInicio ||
      !fechaFin ||
      !tipoTerminacion ||
      salarioMonto === null
    ) {
      return;
    }
    router.push({
      pathname: "/prestaciones/resultado",
      params: {
        fechaInicio,
        fechaFin,
        tipoTerminacion,
        jornada,
        devengado: salariosNumeros.map((valor) => valor ?? 0).join(","),
        salarioOrdinario: String(salarioMonto),
        promedioVacaciones:
          promedioMonto !== null ? String(promedioMonto) : "",
        periodosPendientes: String(periodosPendientes),
        diasAnteriores: String(diasAnterioresNum ?? 0),
        diasGozadosEnCurso: String(diasGozadosNum ?? 0),
        horasExtras: String(incluir.horasExtras ? (horasNum ?? 0) : 0),
        forzarIndemnizacion: indemnizacionMarcada ? "1" : "0",
        incluir: JSON.stringify(incluirEfectivo),
      },
    });
  };

  const opcionTipo = OPCIONES_TIPO_TERMINACION.find(
    (opcion) => opcion.valor === tipoTerminacion,
  );
  const opcionesPeriodos = Array.from({ length: maxPeriodos + 1 }, (_, indice) => ({
    valor: String(indice),
    titulo: String(indice),
  }));

  return (
    <SafeAreaView style={estilos.pantalla} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={estilos.contenedorTeclado}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={estilos.contenido}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
        <View style={estilos.filaSuperior}>
          <Pressable
            onPress={volverAlMenu}
            accessibilityRole="link"
            accessibilityLabel="Volver al Menú principal"
            style={estilos.volver}
          >
            <Text style={estilos.textoVolver}>
              {TEXTOS_PRESTACIONES.volverMenu}
            </Text>
          </Pressable>
          <BotonCompartir testID="compartir-prestaciones" />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {TEXTOS_PRESTACIONES.titulo}
        </Text>

        {numeroErrores > 0 ? (
          <Aviso
            variante="error"
            titulo={
              numeroErrores === 1
                ? "Revisa 1 campo antes de calcular"
                : `Revisa ${numeroErrores} campos antes de calcular`
            }
            texto={TEXTOS_PRESTACIONES.resumenErrores}
            estilo={estilos.avisoResumen}
          />
        ) : null}

        <CampoFecha
          etiqueta={TEXTOS_PRESTACIONES.fechaInicio}
          valor={fechaInicio}
          onChange={setFechaInicio}
        />
        <CampoFecha
          etiqueta={TEXTOS_PRESTACIONES.fechaFin}
          valor={fechaFin}
          onChange={setFechaFin}
          error={errorRango}
          testID="fecha-fin"
        />

        <FilaSelector
          titulo={TEXTOS_PRESTACIONES.tipoTerminacion}
          subtitulo={opcionTipo?.titulo ?? "Sin seleccionar"}
          icono="▤"
          onPress={() => setModalTipo(true)}
          testID="selector-tipo-terminacion"
        />

        <FilaSelector
          titulo={TEXTOS_PRESTACIONES.salariosTitulo}
          subtitulo={`${salariosValidos.length} de 6 salarios ingresados`}
          icono="▥"
          onPress={() => setModalSalarios(true)}
          error={errorSalarios}
          testID="selector-salarios"
        />

        <FilaSelector
          titulo={TEXTOS_PRESTACIONES.jornadaTitulo}
          subtitulo={`${ETIQUETAS_JORNADA[jornada]} (${horasDeJornada(jornada)} horas)`}
          icono="◷"
          onPress={() => setModalJornada(true)}
          testID="selector-jornada"
        />

        <CampoMoneda
          etiqueta={TEXTOS_PRESTACIONES.salarioOrdinario}
          valor={salarioOrdinario}
          onChangeText={setSalarioOrdinario}
          onBlur={() => setSalarioTocado(true)}
          error={errorSalario}
          testID="salario-ordinario"
        />

        <View style={estilos.tarjeta}>
          <Text style={estilos.tituloSeccion}>
            {TEXTOS_PRESTACIONES.conceptosTitulo}
          </Text>

          <CasillaVerificacion
            etiqueta={TEXTOS_PRESTACIONES.indemnizacion}
            activa={indemnizacionMarcada}
            onChange={(valor) =>
              setIncluir((previo) => ({ ...previo, indemnizacion: valor }))
            }
            deshabilitada={indemnizacionBloqueada}
            motivo={motivoIndemnizacion}
            testID="casilla-indemnizacion"
          />
          <View style={estilos.separador} />

          <CasillaVerificacion
            etiqueta={TEXTOS_PRESTACIONES.bono14}
            activa={incluir.bono14}
            onChange={(valor) =>
              setIncluir((previo) => ({ ...previo, bono14: valor }))
            }
            testID="casilla-bono14"
          />
          <View style={estilos.separador} />

          <CasillaVerificacion
            etiqueta={TEXTOS_PRESTACIONES.aguinaldo}
            activa={incluir.aguinaldo}
            onChange={(valor) =>
              setIncluir((previo) => ({ ...previo, aguinaldo: valor }))
            }
            testID="casilla-aguinaldo"
          />
          <View style={estilos.separador} />

          <CasillaVerificacion
            etiqueta={TEXTOS_PRESTACIONES.vacaciones}
            activa={incluir.vacaciones}
            onChange={(valor) =>
              setIncluir((previo) => ({ ...previo, vacaciones: valor }))
            }
            testID="casilla-vacaciones"
          />

          <View style={estilos.bloqueVacaciones}>
            <View style={estilos.filaLectura}>
              <Text style={estilos.textoLectura}>
                {TEXTOS_PRESTACIONES.diasGenerados}
              </Text>
              <Text style={estilos.valorLectura}>
                {previewGenerados !== null
                  ? formatearDias(previewGenerados)
                  : "—"}
              </Text>
            </View>

            <Text style={estilos.etiquetaBloque}>
              {TEXTOS_PRESTACIONES.periodosPendientes}
            </Text>
            <Pressable
              onPress={() => setModalPeriodos(true)}
              disabled={!incluir.vacaciones}
              accessibilityRole="button"
              accessibilityLabel={TEXTOS_PRESTACIONES.periodosPendientes}
              accessibilityState={{ disabled: !incluir.vacaciones }}
              style={[
                estilos.selectorCampo,
                errorPeriodos ? estilos.selectorCampoError : null,
                !incluir.vacaciones ? estilos.selectorCampoDeshabilitado : null,
              ]}
            >
              <Text
                style={[
                  estilos.valorSelector,
                  !incluir.vacaciones ? estilos.valorDeshabilitado : null,
                ]}
              >
                {String(periodosPendientes)}
              </Text>
              <Text style={estilos.flechaSelector} accessible={false}>
                ⌄
              </Text>
            </Pressable>
            {errorPeriodos ? (
              <Text style={estilos.mensajeError} accessibilityRole="alert">
                {errorPeriodos}
              </Text>
            ) : null}

            <CampoNumero
              etiqueta={TEXTOS_PRESTACIONES.diasAnteriores}
              valor={diasAnteriores}
              onChangeText={setDiasAnteriores}
              error={errorDiasAnteriores}
              deshabilitado={!incluir.vacaciones}
              testID="dias-anteriores"
            />
            <CampoNumero
              etiqueta={TEXTOS_PRESTACIONES.diasGozados}
              valor={diasGozados}
              onChangeText={setDiasGozados}
              error={errorDiasGozados}
              deshabilitado={!incluir.vacaciones}
              testID="dias-gozados"
            />

            <View style={estilos.filaLectura}>
              <Text style={estilos.textoLectura}>
                {TEXTOS_PRESTACIONES.totalDias}
              </Text>
              <Text style={estilos.valorLectura}>
                {previewVacaciones !== null
                  ? formatearDias(previewVacaciones.totalDias)
                  : "—"}
              </Text>
            </View>

            {previewVacaciones?.aviso ? (
              <Aviso
                variante="error"
                texto={previewVacaciones.aviso}
                estilo={estilos.avisoVacaciones}
              />
            ) : null}

            <CampoMoneda
              etiqueta={TEXTOS_PRESTACIONES.promedioVacaciones}
              valor={promedioVacaciones}
              onChangeText={setPromedioVacaciones}
              error={errorPromedio}
              deshabilitado={!incluir.vacaciones}
              testID="promedio-vacaciones"
            />
          </View>

          <View style={estilos.separador} />
          <CasillaVerificacion
            etiqueta={TEXTOS_PRESTACIONES.horasExtras}
            activa={incluir.horasExtras}
            onChange={(valor) =>
              setIncluir((previo) => ({ ...previo, horasExtras: valor }))
            }
            testID="casilla-horas-extras"
          />
          <CampoNumero
            etiqueta={TEXTOS_PRESTACIONES.horasExtrasCantidad}
            valor={horasExtras}
            onChangeText={setHorasExtras}
            error={errorHoras}
            deshabilitado={!incluir.horasExtras}
            testID="horas-extras"
          />
          {errorConceptos ? (
            <Text style={estilos.mensajeError} accessibilityRole="alert">
              {errorConceptos}
            </Text>
          ) : null}
        </View>

        <BotonPrincipal
          titulo={TEXTOS_PRESTACIONES.calcular}
          onPress={calcular}
          deshabilitado={!formularioValido}
          testID="calcular-prestaciones"
        />
        </ScrollView>
      </KeyboardAvoidingView>

      <BannerAd testID="banner-prestaciones" />

      <SelectorModal
        visible={modalTipo}
        titulo={TEXTOS_PRESTACIONES.tipoTerminacion}
        descripcion={TEXTOS_PRESTACIONES.tipoTerminacionSubtitulo}
        opciones={OPCIONES_TIPO_TERMINACION}
        seleccionado={tipoTerminacion}
        onSeleccionar={(valor) => {
          setTipoTerminacion(valor);
          const reglaNueva = reglaIndemnizacion(valor);
          setIncluir((previo) => ({
            ...previo,
            indemnizacion: reglaNueva.regla === "si",
          }));
          setModalTipo(false);
        }}
        onCerrar={() => setModalTipo(false)}
      />

      <SelectorModal
        visible={modalJornada}
        titulo={TEXTOS_PRESTACIONES.jornadaTitulo}
        descripcion={TEXTOS_PRESTACIONES.jornadaAyuda}
        opciones={OPCIONES_JORNADA}
        seleccionado={jornada}
        onSeleccionar={(valor) => {
          setJornada(valor);
          setModalJornada(false);
        }}
        onCerrar={() => setModalJornada(false)}
      />

      <SelectorModal
        visible={modalPeriodos}
        titulo={TEXTOS_PRESTACIONES.periodosPendientes}
        opciones={opcionesPeriodos}
        seleccionado={String(periodosPendientes)}
        onSeleccionar={(valor) => {
          setPeriodosPendientes(Number(valor));
          setModalPeriodos(false);
        }}
        onCerrar={() => setModalPeriodos(false)}
      />

      <Modal
        visible={modalSalarios}
        transparent
        animationType="fade"
        onRequestClose={cerrarModalSalarios}
      >
        <View style={estilos.fondoModal}>
          <KeyboardAvoidingView
            style={estilos.contenedorTeclado}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <View style={estilos.tarjetaModal}>
              <View style={estilos.encabezadoModal}>
                <Text style={estilos.tituloModal}>
                  {TEXTOS_PRESTACIONES.salariosTitulo}
                </Text>
                <Pressable
                  onPress={cerrarModalSalarios}
                  accessibilityRole="button"
                  accessibilityLabel="Cerrar últimos 6 salarios"
                  style={estilos.botonCerrarModal}
                >
                  <Text style={estilos.textoCerrarModal} accessible={false}>
                    ✕
                  </Text>
                </Pressable>
              </View>
              <Text style={estilos.ayudaModal}>
                {TEXTOS_PRESTACIONES.salariosAyuda}
              </Text>
              <ScrollView
                ref={scrollSalariosRef}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
                showsVerticalScrollIndicator={false}
                contentContainerStyle={estilos.contenidoScrollModal}
                style={estilos.scrollModal}
              >
                {devengado.map((valor, indice) => (
                  <CampoMoneda
                    key={indice}
                    etiqueta={`Salario ${indice + 1}`}
                    valor={valor}
                    onChangeText={(texto) => actualizarSalario(indice, texto)}
                    onFocus={() => enfocarSalario(indice)}
                    marcador="Q. 0.00"
                    testID={`salario-${indice + 1}`}
                  />
                ))}
              </ScrollView>
              <BotonPrincipal
                titulo="Listo"
                onPress={() => {
                  setSalariosTocado(true);
                  setModalSalarios(false);
                }}
              />
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenedorTeclado: {
    flex: 1,
  },
  contenido: {
    paddingHorizontal: dimensiones.margenLateral,
    paddingTop: espaciado.lg,
    paddingBottom: espaciado.xxxl,
  },
  volver: {
    minHeight: 48,
    alignSelf: "flex-start",
    justifyContent: "center",
    paddingRight: espaciado.md,
  },
  filaSuperior: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  avisoResumen: {
    marginBottom: espaciado.lg,
  },
  tarjeta: {
    padding: espaciado.lg,
    marginBottom: espaciado.lg,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tituloSeccion: {
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  ayuda: {
    marginTop: espaciado.xs,
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    color: colores.textoSuave,
  },
  separador: {
    height: bordes.fino,
    backgroundColor: colores.borde,
    marginBottom: espaciado.xs,
  },
  bloqueVacaciones: {
    marginTop: espaciado.sm,
    marginBottom: espaciado.sm,
  },
  filaLectura: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: espaciado.sm,
  },
  textoLectura: {
    flex: 1,
    marginRight: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  valorLectura: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  etiquetaBloque: {
    marginTop: espaciado.sm,
    marginBottom: espaciado.xs,
    fontSize: tamanosTexto.etiqueta,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  ayudaBloque: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
  selectorCampo: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    borderRadius: radios.campo,
    paddingHorizontal: espaciado.lg,
    paddingVertical: espaciado.sm,
    marginBottom: espaciado.md,
    backgroundColor: colores.tarjeta,
  },
  selectorCampoError: {
    borderColor: colores.error,
  },
  selectorCampoDeshabilitado: {
    backgroundColor: colores.fondo,
  },
  valorSelector: {
    fontSize: tamanosTexto.cuerpo,
    color: colores.texto,
  },
  valorDeshabilitado: {
    color: colores.textoSuave,
  },
  flechaSelector: {
    fontSize: 20,
    color: colores.primario,
  },
  mensajeError: {
    marginTop: espaciado.xs,
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.error,
  },
  avisoVacaciones: {
    marginBottom: espaciado.md,
  },
  fondoModal: {
    flex: 1,
    justifyContent: "center",
    padding: espaciado.lg,
    backgroundColor: "rgba(20, 32, 43, 0.45)",
  },
  tarjetaModal: {
    maxHeight: "88%",
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
    padding: espaciado.lg,
  },
  encabezadoModal: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tituloModal: {
    flex: 1,
    marginRight: espaciado.sm,
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.negrita,
    color: colores.texto,
  },
  botonCerrarModal: {
    minHeight: 48,
    minWidth: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radios.campo,
    backgroundColor: colores.fondo,
  },
  textoCerrarModal: {
    fontSize: 18,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  ayudaModal: {
    marginTop: espaciado.xs,
    marginBottom: espaciado.md,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
  },
  scrollModal: {
    marginBottom: espaciado.sm,
  },
  contenidoScrollModal: {
    paddingBottom: 96,
  },
});
