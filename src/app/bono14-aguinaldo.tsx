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
  BotonAyuda,
  BotonCompartir,
  BotonPrincipal,
  CampoFecha,
  CampoMoneda,
  FilaSelector,
} from "@/components";
import { TEXTOS_BONO14_AGUINALDO } from "@/content/bono14Aguinaldo";
import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";
import { calcularAcumuladoBono14Aguinaldo } from "@/utils/bono14Aguinaldo";
import { formatoMoneda } from "@/utils/formatoMoneda";
import { parsearMonto } from "@/utils/validaciones";

interface FilaMontoProps {
  etiqueta: string;
  monto: string;
  detalle?: string;
  esTotal?: boolean;
  testID?: string;
}

function FilaMonto({
  etiqueta,
  monto,
  detalle,
  esTotal = false,
  testID,
}: FilaMontoProps) {
  return (
    <View
      style={[estilos.filaMonto, esTotal ? estilos.filaMontoTotal : null]}
      accessible
      accessibilityLabel={`${etiqueta}${detalle ? `, ${detalle}` : ""}: ${monto}`}
      testID={testID}
    >
      <View style={estilos.textosFila}>
        <Text
          style={[estilos.etiquetaFila, esTotal ? estilos.etiquetaTotal : null]}
        >
          {etiqueta}
        </Text>
        {detalle ? <Text style={estilos.detalleFila}>{detalle}</Text> : null}
      </View>
      <Text style={[estilos.montoFila, esTotal ? estilos.montoTotal : null]}>
        {monto}
      </Text>
    </View>
  );
}

export default function Bono14AguinaldoScreen() {
  const [fechaInicio, setFechaInicio] = useState<string | null>(null);
  const [fechaCorte, setFechaCorte] = useState<string | null>(null);
  const [salarioOrdinario, setSalarioOrdinario] = useState("");
  const [salarioTocado, setSalarioTocado] = useState(false);
  const [mostrarAyudaSalario, setMostrarAyudaSalario] = useState(false);
  const [devengado, setDevengado] = useState<string[]>([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);
  const [salariosTocado, setSalariosTocado] = useState(false);
  const [modalSalarios, setModalSalarios] = useState(false);
  const scrollSalariosRef = useRef<ScrollViewInstance>(null);

  const rangoInvalido =
    fechaInicio !== null && fechaCorte !== null && fechaCorte < fechaInicio;
  const errorRango = rangoInvalido
    ? TEXTOS_BONO14_AGUINALDO.errorRango
    : undefined;

  const salarioMonto = parsearMonto(salarioOrdinario);
  const salarioValido = salarioMonto !== null && salarioMonto > 0;
  const errorSalario =
    salarioTocado && !salarioValido
      ? TEXTOS_BONO14_AGUINALDO.errorSalario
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
      ? TEXTOS_BONO14_AGUINALDO.errorSalarios
      : undefined;

  const resultado = useMemo(() => {
    if (
      !fechaInicio ||
      !fechaCorte ||
      rangoInvalido ||
      !salarioValido ||
      salarioMonto === null ||
      !salariosCompletos
    ) {
      return null;
    }
    try {
      return calcularAcumuladoBono14Aguinaldo({
        fechaInicio,
        fechaCorte,
        salarioOrdinario: salarioMonto,
        ultimos6Salarios: salariosValidos,
      });
    } catch {
      return null;
    }
  }, [
    fechaInicio,
    fechaCorte,
    rangoInvalido,
    salarioValido,
    salarioMonto,
    salariosCompletos,
    salariosValidos,
  ]);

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

  const volverAlMenu = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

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
                {TEXTOS_BONO14_AGUINALDO.volverMenu}
              </Text>
            </Pressable>
            <BotonCompartir testID="compartir-bono14-aguinaldo" />
          </View>

          <Text style={estilos.titulo} accessibilityRole="header">
            {TEXTOS_BONO14_AGUINALDO.titulo}
          </Text>

          <CampoFecha
            etiqueta={TEXTOS_BONO14_AGUINALDO.fechaInicio}
            valor={fechaInicio}
            onChange={setFechaInicio}
            testID="fecha-inicio-bono14-aguinaldo"
          />
          <CampoFecha
            etiqueta={TEXTOS_BONO14_AGUINALDO.fechaCorte}
            valor={fechaCorte}
            onChange={setFechaCorte}
            error={errorRango}
            testID="fecha-corte-bono14-aguinaldo"
          />

          <FilaSelector
            titulo={TEXTOS_BONO14_AGUINALDO.salariosTitulo}
            subtitulo={`${salariosValidos.length} de 6 salarios ingresados`}
            icono="▥"
            onPress={() => setModalSalarios(true)}
            error={errorSalarios}
            testID="selector-salarios-bono14-aguinaldo"
          />

          <CampoMoneda
            etiqueta={TEXTOS_BONO14_AGUINALDO.salarioOrdinario}
            valor={salarioOrdinario}
            onChangeText={setSalarioOrdinario}
            onBlur={() => setSalarioTocado(true)}
            error={errorSalario}
            accionEtiqueta={
              <BotonAyuda
                activo={mostrarAyudaSalario}
                onPress={() => setMostrarAyudaSalario((previo) => !previo)}
                accesibilidadEtiqueta={
                  TEXTOS_BONO14_AGUINALDO.ayudaSalarioEtiqueta
                }
                testID="ayuda-salario-ordinario-bono14-aguinaldo"
              />
            }
            testID="salario-ordinario-bono14-aguinaldo"
          />

          {mostrarAyudaSalario ? (
            <View style={estilos.panelAyuda}>
              <Text style={estilos.textoAyuda}>
                {TEXTOS_BONO14_AGUINALDO.salarioOrdinarioAyuda}
              </Text>
            </View>
          ) : null}

          <View style={estilos.tarjetaResultado}>
            <Text style={estilos.tituloResultado}>
              {TEXTOS_BONO14_AGUINALDO.resumenTitulo}
            </Text>

            <FilaMonto
              etiqueta={TEXTOS_BONO14_AGUINALDO.bono14}
              monto={
                resultado?.bono14.montoFormateado ?? formatoMoneda(0)
              }
              detalle={
                resultado
                  ? `${resultado.bono14.diasEfectivos} ${TEXTOS_BONO14_AGUINALDO.dias}`
                  : undefined
              }
              testID="resultado-bono14"
            />
            <FilaMonto
              etiqueta={TEXTOS_BONO14_AGUINALDO.aguinaldo}
              monto={
                resultado?.aguinaldo.montoFormateado ?? formatoMoneda(0)
              }
              detalle={
                resultado
                  ? `${resultado.aguinaldo.diasEfectivos} ${TEXTOS_BONO14_AGUINALDO.dias}`
                  : undefined
              }
              testID="resultado-aguinaldo"
            />
            <FilaMonto
              etiqueta={TEXTOS_BONO14_AGUINALDO.total}
              monto={resultado?.totalFormateado ?? formatoMoneda(0)}
              esTotal
              testID="resultado-total-bono14-aguinaldo"
            />

            {resultado?.promedio6Formateado ? (
              <Text style={estilos.promedioSeis}>
                {TEXTOS_BONO14_AGUINALDO.promedioRecientes}:{" "}
                {resultado.promedio6Formateado}
              </Text>
            ) : null}

            <Aviso
              texto={TEXTOS_BONO14_AGUINALDO.avisoOrientativo}
              estilo={estilos.avisoOrientativo}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <BannerAd testID="banner-bono14-aguinaldo" />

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
                  {TEXTOS_BONO14_AGUINALDO.salariosTitulo}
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
                {TEXTOS_BONO14_AGUINALDO.salariosAyuda}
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
  filaSuperior: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  panelAyuda: {
    marginTop: -espaciado.xs,
    marginBottom: espaciado.md,
    padding: espaciado.md,
    borderRadius: radios.campo,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.primarioSuave,
  },
  textoAyuda: {
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 20,
    color: colores.texto,
  },
  tarjetaResultado: {
    marginTop: espaciado.md,
    marginBottom: espaciado.lg,
    padding: espaciado.lg,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tituloResultado: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  filaMonto: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: espaciado.md,
    borderBottomWidth: bordes.fino,
    borderBottomColor: colores.borde,
  },
  filaMontoTotal: {
    borderBottomWidth: 0,
    paddingTop: espaciado.lg,
    paddingBottom: espaciado.xs,
  },
  textosFila: {
    flex: 1,
    marginRight: espaciado.md,
  },
  etiquetaFila: {
    fontSize: tamanosTexto.cuerpo,
    color: colores.texto,
    fontWeight: pesosTexto.normal,
  },
  etiquetaTotal: {
    fontSize: tamanosTexto.tituloSeccion,
    fontWeight: pesosTexto.negrita,
    color: colores.primario,
  },
  detalleFila: {
    marginTop: 2,
    fontSize: tamanosTexto.auxiliar,
    color: colores.textoSuave,
  },
  montoFila: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
    textAlign: "right",
  },
  montoTotal: {
    fontSize: tamanosTexto.montoTotal,
    fontWeight: pesosTexto.negrita,
  },
  promedioSeis: {
    marginTop: espaciado.sm,
    fontSize: tamanosTexto.etiqueta,
    color: colores.textoSuave,
  },
  avisoOrientativo: {
    marginTop: espaciado.md,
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
