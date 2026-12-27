import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import {
  Aviso,
  BotonAyuda,
  BotonCompartir,
  CampoMoneda,
  CasillaVerificacion,
  FilaResultado,
} from "@/components";
import { PARAMETROS } from "@/config/parametros";
import { TEXTOS_COMPARTIR } from "@/content/compartir";
import { TEXTOS_SALARIO_LIQUIDO } from "@/content/salarioLiquido";
import { calcularSalarioLiquido } from "@/domain/salarioLiquido";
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
import { parsearMonto } from "@/utils/validaciones";
import { construirTextoCompartirSalarioLiquido } from "@/utils/compartirResultado";

function round2(valor: number): number {
  return Math.round((valor + Number.EPSILON) * 100) / 100;
}

interface FilaInterruptorProps {
  etiqueta: string;
  activo: boolean;
  onCambio: (valor: boolean) => void;
  monto?: string;
  testID: string;
}

function FilaInterruptor({
  etiqueta,
  activo,
  onCambio,
  monto,
  testID,
}: FilaInterruptorProps) {
  return (
    <Pressable
      onPress={() => onCambio(!activo)}
      accessibilityRole="switch"
      accessibilityLabel={etiqueta}
      accessibilityState={{ checked: activo }}
      testID={testID}
      style={estilos.filaInterruptor}
    >
      <Text style={estilos.etiquetaInterruptor}>{etiqueta}</Text>
      {monto ? <Text style={estilos.montoBonificacion}>{monto}</Text> : null}
      <Switch
        value={activo}
        onValueChange={onCambio}
        trackColor={{ false: colores.borde, true: colores.primario }}
        thumbColor={colores.tarjeta}
        ios_backgroundColor={colores.borde}
        pointerEvents="none"
        accessible={false}
      />
    </Pressable>
  );
}

export default function SalarioLiquidoScreen() {
  const [brutoTexto, setBrutoTexto] = useState("");
  const [brutoTocado, setBrutoTocado] = useState(false);
  const [descontarIgss, setDescontarIgss] = useState(false);
  const [bonificacion, setBonificacion] = useState(false);
  const [otrosActivo, setOtrosActivo] = useState(false);
  const [otrosTexto, setOtrosTexto] = useState("");
  const [otrosTocado, setOtrosTocado] = useState(false);
  const [mostrarAyudaBruto, setMostrarAyudaBruto] = useState(false);
  const [errorCompartir, setErrorCompartir] = useState(false);

  const bruto = parsearMonto(brutoTexto);
  const brutoValido = bruto !== null && bruto > 0;
  const errorBruto =
    brutoTocado && !brutoValido
      ? TEXTOS_SALARIO_LIQUIDO.errorBruto
      : undefined;

  const otrosMontoCalc = parsearMonto(otrosTexto);
  const otrosValido = otrosMontoCalc !== null && otrosMontoCalc > 0;
  const errorOtros =
    otrosActivo && otrosTocado && !otrosValido
      ? TEXTOS_SALARIO_LIQUIDO.errorOtros
      : undefined;
  const otrosMonto = otrosActivo && otrosValido ? (otrosMontoCalc ?? 0) : 0;

  const resultado = useMemo(() => {
    if (!brutoValido || bruto === null) {
      return null;
    }
    try {
      return calcularSalarioLiquido({ bruto, descontarIgss, bonificacion });
    } catch {
      return null;
    }
  }, [brutoValido, bruto, descontarIgss, bonificacion]);

  const igss = resultado?.igss ?? 0;
  const total = resultado ? round2(resultado.liquido + otrosMonto) : 0;
  const resultadoCompartir = resultado
    ? { ...resultado, liquido: total }
    : null;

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
              {TEXTOS_SALARIO_LIQUIDO.volverMenu}
            </Text>
          </Pressable>
          <BotonCompartir
            mensaje={() =>
              resultadoCompartir
                ? construirTextoCompartirSalarioLiquido(resultadoCompartir)
                : ""
            }
            etiquetaAccesibilidad={TEXTOS_COMPARTIR.etiquetaCompartir}
            onError={() => setErrorCompartir(true)}
            deshabilitado={!resultadoCompartir}
            testID="compartir-salario-liquido"
          />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {TEXTOS_SALARIO_LIQUIDO.titulo}
        </Text>

        {errorCompartir ? (
          <Aviso
            variante="error"
            texto={TEXTOS_COMPARTIR.error}
            estilo={estilos.avisoCompartir}
          />
        ) : null}

        <CampoMoneda
          etiqueta={TEXTOS_SALARIO_LIQUIDO.salarioBruto}
          valor={brutoTexto}
          onChangeText={setBrutoTexto}
          onBlur={() => setBrutoTocado(true)}
          error={errorBruto}
          accionEtiqueta={
            <BotonAyuda
              activo={mostrarAyudaBruto}
              onPress={() => setMostrarAyudaBruto((previo) => !previo)}
              accesibilidadEtiqueta={
                TEXTOS_SALARIO_LIQUIDO.ayudaSalarioBrutoEtiqueta
              }
              testID="ayuda-salario-bruto"
            />
          }
          testID="salario-bruto"
        />

        {mostrarAyudaBruto ? (
          <View style={estilos.panelAyuda}>
            <Text style={estilos.textoAyuda}>
              {TEXTOS_SALARIO_LIQUIDO.ayudaCalculoBruto}
            </Text>
            <Text style={estilos.textoAyuda}>
              {TEXTOS_SALARIO_LIQUIDO.ayudaSalarioOrdinarioMensual}
            </Text>
          </View>
        ) : null}

        <View style={estilos.tarjeta}>
          <Text style={estilos.tituloTarjeta}>
            {TEXTOS_SALARIO_LIQUIDO.deducciones}
          </Text>
          <CasillaVerificacion
            etiqueta={TEXTOS_SALARIO_LIQUIDO.igss}
            activa={descontarIgss}
            onChange={setDescontarIgss}
            accesorio={
              <Text style={estilos.montoDeduccion}>{formatoMoneda(igss)}</Text>
            }
            accesibilidadEtiqueta={`${TEXTOS_SALARIO_LIQUIDO.igss}, ${formatoMoneda(igss)}`}
            testID="descontar-igss"
          />
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.tituloTarjeta}>
            {TEXTOS_SALARIO_LIQUIDO.ingresosAdicionales}
          </Text>
          <FilaInterruptor
            etiqueta={TEXTOS_SALARIO_LIQUIDO.bonificacion}
            activo={bonificacion}
            onCambio={setBonificacion}
            monto={formatoMoneda(PARAMETROS.bonificacionIncentivo)}
            testID="bonificacion-incentivo"
          />
          <View style={estilos.separador} />
          <FilaInterruptor
            etiqueta={TEXTOS_SALARIO_LIQUIDO.otros}
            activo={otrosActivo}
            onCambio={setOtrosActivo}
            testID="otros-ingresos"
          />
          {otrosActivo ? (
            <View style={estilos.bloqueOtros}>
              <CampoMoneda
                etiqueta={TEXTOS_SALARIO_LIQUIDO.otrosMonto}
                valor={otrosTexto}
                onChangeText={setOtrosTexto}
                onBlur={() => setOtrosTocado(true)}
                ayuda={TEXTOS_SALARIO_LIQUIDO.otrosDetalle}
                error={errorOtros}
                testID="monto-otros-ingresos"
              />
            </View>
          ) : null}
        </View>

        <View style={estilos.tarjetaTotal}>
          {otrosActivo ? (
            <FilaResultado
              etiqueta={TEXTOS_SALARIO_LIQUIDO.otrosDetalle}
              monto={otrosMonto}
              testID="otros-salario-liquido"
            />
          ) : null}
          <FilaResultado
            etiqueta={TEXTOS_SALARIO_LIQUIDO.totalTitulo}
            monto={total}
            esTotal
            testID="total-salario-liquido"
          />
        </View>

        <Aviso texto={TEXTOS_SALARIO_LIQUIDO.avisoLegal} />
      </ScrollView>

      <BannerAd testID="banner-salario-liquido" />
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
    marginBottom: espaciado.xs,
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 20,
    color: colores.texto,
  },
  tarjeta: {
    padding: espaciado.lg,
    marginBottom: espaciado.md,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  tituloTarjeta: {
    marginBottom: espaciado.sm,
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  montoDeduccion: {
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.textoSuave,
  },
  filaInterruptor: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
  },
  etiquetaInterruptor: {
    flex: 1,
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.texto,
  },
  montoBonificacion: {
    marginRight: espaciado.md,
    fontSize: tamanosTexto.cuerpo,
    fontWeight: pesosTexto.seminegrita,
    color: colores.primario,
  },
  separador: {
    height: bordes.fino,
    backgroundColor: colores.borde,
    marginVertical: espaciado.xs,
  },
  bloqueOtros: {
    marginTop: espaciado.sm,
  },
  tarjetaTotal: {
    marginTop: espaciado.md,
    marginBottom: espaciado.lg,
    padding: espaciado.lg,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
});
