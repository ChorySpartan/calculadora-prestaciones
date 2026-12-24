import { router } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import {
  Aviso,
  BotonCompartir,
  BotonPrincipal,
  CampoMoneda,
  CampoNumero,
  FilaResultado,
  FilaSelector,
  SelectorModal,
} from "@/components";
import { TEXTOS_COMPARTIR } from "@/content/compartir";
import {
  ETIQUETAS_JORNADA,
  OPCIONES_JORNADA,
  TEXTOS_HORAS_EXTRAS,
} from "@/content/horasExtras";
import { calcularHorasExtras } from "@/domain/horasExtras";
import { horasDeJornada } from "@/domain/jornada";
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
import { construirTextoCompartirHorasExtras } from "@/utils/compartirResultado";

function parsearHoras(texto: string): number | null {
  const limpio = texto.trim().replace(/,/g, "");
  if (limpio === "" || !/^\d+(\.\d+)?$/.test(limpio)) {
    return null;
  }
  const valor = Number(limpio);
  return Number.isFinite(valor) ? valor : null;
}

export default function HorasExtrasScreen() {
  const { jornada, setJornada } = useJornada();

  const [salarioTexto, setSalarioTexto] = useState("");
  const [salarioTocado, setSalarioTocado] = useState(false);
  const [horasTexto, setHorasTexto] = useState("");
  const [horasTocado, setHorasTocado] = useState(false);
  const [modalJornada, setModalJornada] = useState(false);
  const [errorCompartir, setErrorCompartir] = useState(false);

  const salario = parsearMonto(salarioTexto);
  const salarioValido = salario !== null && salario > 0;
  const errorSalario =
    salarioTocado && !salarioValido
      ? TEXTOS_HORAS_EXTRAS.errorSalario
      : undefined;

  const horas = parsearHoras(horasTexto);
  const horasValidas = horas !== null && horas > 0;
  const errorHoras =
    horasTocado && !horasValidas
      ? TEXTOS_HORAS_EXTRAS.errorHoras
      : undefined;

  const resultado = useMemo(() => {
    if (
      !salarioValido ||
      salario === null ||
      !horasValidas ||
      horas === null
    ) {
      return null;
    }
    try {
      return calcularHorasExtras({
        salarioOrdinario: salario,
        horas,
        jornada,
      });
    } catch {
      return null;
    }
  }, [salarioValido, salario, horasValidas, horas, jornada]);

  const total = resultado?.total ?? 0;
  const formularioValido = salarioValido && horasValidas;

  const volverAlMenu = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView style={estilos.pantalla} edges={["top", "bottom"]}>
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
              {TEXTOS_HORAS_EXTRAS.volverMenu}
            </Text>
          </Pressable>
          <BotonCompartir
            mensaje={() =>
              resultado && salario !== null && horas !== null
                ? construirTextoCompartirHorasExtras({
                    salarioOrdinario: salario,
                    horas,
                    jornada,
                    resultado,
                  })
                : ""
            }
            etiquetaAccesibilidad={TEXTOS_COMPARTIR.etiquetaCompartir}
            onError={() => setErrorCompartir(true)}
            deshabilitado={!resultado}
            testID="compartir-horas-extras"
          />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {TEXTOS_HORAS_EXTRAS.titulo}
        </Text>

        {errorCompartir ? (
          <Aviso
            variante="error"
            texto={TEXTOS_COMPARTIR.error}
            estilo={estilos.avisoCompartir}
          />
        ) : null}

        <CampoMoneda
          etiqueta={TEXTOS_HORAS_EXTRAS.salarioOrdinario}
          valor={salarioTexto}
          onChangeText={setSalarioTexto}
          onBlur={() => setSalarioTocado(true)}
          error={errorSalario}
          testID="salario-ordinario-horas"
        />

        <CampoNumero
          etiqueta={TEXTOS_HORAS_EXTRAS.horasTrabajadas}
          valor={horasTexto}
          onChangeText={setHorasTexto}
          onBlur={() => setHorasTocado(true)}
          marcador="0"
          error={errorHoras}
          testID="horas-extras-trabajadas"
        />

        <FilaSelector
          titulo={TEXTOS_HORAS_EXTRAS.jornadaTitulo}
          subtitulo={`${ETIQUETAS_JORNADA[jornada]} (${horasDeJornada(jornada)} horas)`}
          icono="◷"
          onPress={() => setModalJornada(true)}
          testID="selector-jornada-horas"
        />

        <BotonPrincipal
          titulo={TEXTOS_HORAS_EXTRAS.calcular}
          onPress={() => {
            setSalarioTocado(true);
            setHorasTocado(true);
          }}
          deshabilitado={!formularioValido}
          testID="calcular-horas-extras"
        />

        <View style={estilos.tarjetaTotal}>
          <FilaResultado
            etiqueta={TEXTOS_HORAS_EXTRAS.totalTitulo}
            monto={total}
            esTotal
            testID="total-horas-extras"
          />
          <Text style={estilos.ayudaTotal}>
            {TEXTOS_HORAS_EXTRAS.totalAyuda}
          </Text>
        </View>

        <Aviso texto={TEXTOS_HORAS_EXTRAS.avisoLegal} />
      </ScrollView>

      <BannerAd testID="banner-horas-extras" />

      <SelectorModal
        visible={modalJornada}
        titulo={TEXTOS_HORAS_EXTRAS.jornadaTitulo}
        descripcion={TEXTOS_HORAS_EXTRAS.jornadaAyuda}
        opciones={OPCIONES_JORNADA}
        seleccionado={jornada}
        onSeleccionar={(valor) => {
          setJornada(valor);
          setModalJornada(false);
        }}
        onCerrar={() => setModalJornada(false)}
      />
    </SafeAreaView>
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
  tarjetaTotal: {
    marginTop: espaciado.lg,
    marginBottom: espaciado.lg,
    padding: espaciado.lg,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  ayudaTotal: {
    marginTop: espaciado.xs,
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 20,
    color: colores.textoSuave,
  },
});
