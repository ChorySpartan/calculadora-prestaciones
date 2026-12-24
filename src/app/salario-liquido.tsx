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
  BotonCompartir,
  BotonPrincipal,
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

export default function SalarioLiquidoScreen() {
  const [brutoTexto, setBrutoTexto] = useState("");
  const [brutoTocado, setBrutoTocado] = useState(false);
  const [descontarIgss, setDescontarIgss] = useState(false);
  const [bonificacion, setBonificacion] = useState(false);
  const [errorCompartir, setErrorCompartir] = useState(false);

  const bruto = parsearMonto(brutoTexto);
  const brutoValido = bruto !== null && bruto > 0;
  const errorBruto =
    brutoTocado && !brutoValido
      ? TEXTOS_SALARIO_LIQUIDO.errorBruto
      : undefined;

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
  const total = resultado?.liquido ?? 0;
  const formularioValido = brutoValido;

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
              resultado
                ? construirTextoCompartirSalarioLiquido(resultado)
                : ""
            }
            etiquetaAccesibilidad={TEXTOS_COMPARTIR.etiquetaCompartir}
            onError={() => setErrorCompartir(true)}
            deshabilitado={!resultado}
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
          testID="salario-bruto"
        />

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
          <Pressable
            onPress={() => setBonificacion((previo) => !previo)}
            accessibilityRole="switch"
            accessibilityLabel={TEXTOS_SALARIO_LIQUIDO.bonificacion}
            accessibilityState={{ checked: bonificacion }}
            testID="bonificacion-incentivo"
            style={estilos.filaInterruptor}
          >
            <Text style={estilos.etiquetaInterruptor}>
              {TEXTOS_SALARIO_LIQUIDO.bonificacion}
            </Text>
            <Text style={estilos.montoBonificacion}>
              {formatoMoneda(PARAMETROS.bonificacionIncentivo)}
            </Text>
            <Switch
              value={bonificacion}
              onValueChange={setBonificacion}
              trackColor={{ false: colores.borde, true: colores.primario }}
              thumbColor={colores.tarjeta}
              ios_backgroundColor={colores.borde}
              pointerEvents="none"
              accessible={false}
            />
          </Pressable>
        </View>

        <BotonPrincipal
          titulo={TEXTOS_SALARIO_LIQUIDO.calcular}
          onPress={() => setBrutoTocado(true)}
          deshabilitado={!formularioValido}
          testID="calcular-salario-liquido"
        />

        <View style={estilos.tarjetaTotal}>
          <FilaResultado
            etiqueta={TEXTOS_SALARIO_LIQUIDO.totalTitulo}
            monto={total}
            esTotal
            testID="total-salario-liquido"
          />
          <Text style={estilos.ayudaTotal}>
            {TEXTOS_SALARIO_LIQUIDO.totalAyuda}
          </Text>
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
