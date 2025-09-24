import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function App() {
  const [texto, setTexto] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Escribe algo:</Text>

      <View style={styles.box}>
        <Text style={styles.textoMostrado}>{texto}</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder="Escribe aquí..."
        value={texto}
        onChangeText={(valor) => setTexto(valor)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: "bold",
  },
  input: {
    padding: 10,
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    width: "100%",
    paddingHorizontal: 10,
    marginTop: 20,   
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  box: {
    width: "100%",
    minHeight: 80,
    borderWidth: 2,
    borderColor: "#ff6200ff",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#eaf3ff",
    padding: 10, // 👈 Extra espacio interno en el contenedor
  },
  textoMostrado: {
    fontSize: 18,
    color: "#333",
  },
});
