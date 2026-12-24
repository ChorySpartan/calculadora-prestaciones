import { router } from "expo-router";
import { useState } from "react";
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { BannerAd } from "@/ads/BannerAd";
import { Aviso, BotonCompartir, BotonPrincipal, CampoTexto } from "@/components";
import {
  AVISO_LEGAL,
  CORREO_CONTACTO,
  TEXTOS_CONTACTO,
} from "@/content/informativas";
import {
  bordes,
  colores,
  dimensiones,
  espaciado,
  pesosTexto,
  radios,
  tamanosTexto,
} from "@/theme";
import { validarCorreo } from "@/utils/validaciones";
import { construirUrlCorreoContacto } from "@/utils/correoContacto";

interface EstadoEnvio {
  tipo: "exito" | "error";
  texto: string;
}

export default function ContactoScreen() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [correoTocado, setCorreoTocado] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [mensajeTocado, setMensajeTocado] = useState(false);
  const [estadoEnvio, setEstadoEnvio] = useState<EstadoEnvio | null>(null);

  const correoNormalizado = correo.trim();
  const correoValido =
    correoNormalizado === "" || validarCorreo(correoNormalizado);
  const mensajeValido = mensaje.trim().length > 0;

  const errorCorreo =
    correoTocado && !correoValido
      ? TEXTOS_CONTACTO.errorCorreo
      : undefined;
  const errorMensaje =
    mensajeTocado && !mensajeValido
      ? TEXTOS_CONTACTO.errorMensaje
      : undefined;

  const volverAlMenu = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/");
    }
  };

  const enviarMensaje = async () => {
    setCorreoTocado(true);
    setMensajeTocado(true);
    setEstadoEnvio(null);

    if (!correoValido || !mensajeValido) {
      return;
    }

    const url = construirUrlCorreoContacto(CORREO_CONTACTO, {
      nombre,
      correo: correoNormalizado,
      mensaje,
    });

    try {
      await Linking.openURL(url);
      setEstadoEnvio({ tipo: "exito", texto: TEXTOS_CONTACTO.avisoExito });
    } catch {
      setEstadoEnvio({ tipo: "error", texto: TEXTOS_CONTACTO.avisoError });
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
              {TEXTOS_CONTACTO.volverMenu}
            </Text>
          </Pressable>
          <BotonCompartir testID="compartir-contacto" />
        </View>

        <Text style={estilos.titulo} accessibilityRole="header">
          {TEXTOS_CONTACTO.titulo}
        </Text>

        <Text style={estilos.introduccion}>{TEXTOS_CONTACTO.introduccion}</Text>

        <View style={estilos.tarjeta}>
          <CampoTexto
            etiqueta={TEXTOS_CONTACTO.nombre}
            valor={nombre}
            onChangeText={setNombre}
            marcador={TEXTOS_CONTACTO.nombreMarcador}
            autoCapitalize="words"
            testID="contacto-nombre"
          />

          <CampoTexto
            etiqueta={TEXTOS_CONTACTO.correo}
            valor={correo}
            onChangeText={setCorreo}
            onBlur={() => setCorreoTocado(true)}
            marcador={TEXTOS_CONTACTO.correoMarcador}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errorCorreo}
            testID="contacto-correo"
          />

          <CampoTexto
            etiqueta={TEXTOS_CONTACTO.mensaje}
            valor={mensaje}
            onChangeText={setMensaje}
            onBlur={() => setMensajeTocado(true)}
            marcador={TEXTOS_CONTACTO.mensajeMarcador}
            multilinea
            error={errorMensaje}
            testID="contacto-mensaje"
          />

          <BotonPrincipal
            titulo={TEXTOS_CONTACTO.enviar}
            onPress={() => {
              void enviarMensaje();
            }}
            testID="contacto-enviar"
          />

          <Text style={estilos.nota}>{TEXTOS_CONTACTO.nota}</Text>

          {estadoEnvio ? (
            <Aviso
              variante={estadoEnvio.tipo === "error" ? "error" : "info"}
              texto={estadoEnvio.texto}
              estilo={estilos.avisoEnvio}
            />
          ) : null}
        </View>

        <Text style={estilos.avisoLegal}>{AVISO_LEGAL}</Text>
      </ScrollView>

      <BannerAd testID="banner-contacto" />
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
  introduccion: {
    marginBottom: espaciado.lg,
    fontSize: tamanosTexto.etiqueta,
    lineHeight: 21,
    color: colores.texto,
  },
  tarjeta: {
    padding: espaciado.lg,
    marginBottom: espaciado.lg,
    borderRadius: radios.tarjeta,
    borderWidth: bordes.fino,
    borderColor: colores.borde,
    backgroundColor: colores.tarjeta,
  },
  nota: {
    marginTop: espaciado.md,
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
    textAlign: "center",
  },
  avisoEnvio: {
    marginTop: espaciado.md,
  },
  avisoLegal: {
    fontSize: tamanosTexto.auxiliar,
    lineHeight: 17,
    color: colores.textoSuave,
    textAlign: "center",
  },
});
