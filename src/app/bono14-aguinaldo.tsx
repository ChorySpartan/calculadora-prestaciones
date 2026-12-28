import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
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
  CampoFecha,
  CampoMoneda,
  FilaSelector,
  ModalUltimosSalarios,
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
  const [cantidadSalarios, setCantidadSalarios] = useState(6);
  const [salariosTocado, setSalariosTocado] = useState(false);
  const [modalSalarios, setModalSalarios] = useState(false);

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
  const salariosActivos = salariosNumeros.slice(0, cantidadSalarios);
  const salariosValidos = salariosActivos.filter(
    (valor): valor is number => valor !== null && valor > 0,
  );
  const salariosCompletos = salariosValidos.length === cantidadSalarios;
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
    if (devengado.slice(0, cantidadSalarios).some((valor) => valor.trim() !== "")) {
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
            subtitulo={`${salariosValidos.length} de ${cantidadSalarios} salarios ingresados`}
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

      <ModalUltimosSalarios
        visible={modalSalarios}
        valores={devengado}
        titulo={TEXTOS_BONO14_AGUINALDO.salariosTitulo}
        ayuda={TEXTOS_BONO14_AGUINALDO.salariosAyuda}
        cantidad={cantidadSalarios}
        onChangeValor={actualizarSalario}
        onChangeCantidad={(cantidad) => {
          setCantidadSalarios(cantidad);
          setSalariosTocado(false);
        }}
        onCerrar={cerrarModalSalarios}
        onListo={() => {
          setSalariosTocado(true);
          setModalSalarios(false);
        }}
        testID="modal-salarios-bono14-aguinaldo"
      />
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
});
