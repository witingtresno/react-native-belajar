import { StyleSheet, Text, View } from "react-native";
import React from "react";

export default function App() {
  // variabel
  const nama = "Rinaldi Firdaus";
  const kota = "Magelang";
  const umur = 26;

  // function cek umur
  function cekUmur(umur) {
    if (umur >= 18) {
      return "Dewasa";
    } else {
      return "Belum Dewasa";
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perkenalan Diri</Text>

      <Text style={styles.text}>Nama: {nama}</Text>
      <Text style={styles.text}>Kota: {kota}</Text>
      <Text style={styles.text}>Umur: {umur}</Text>

      <Text style={styles.status}>Status: {cekUmur(umur)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e7b594ff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "blue",
    marginBottom: 10,
    fontFamily: "serif",
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
    fontFamily: "monospace",
  },
  status: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
    color: "green",
    fontFamily: "sans-serif",
  },
});