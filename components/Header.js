// --- Header.js ---
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Header({ title, subtitle, showBack, onBack }) {
  return (
    <View style={styles.header}>
      <View style={styles.row}>
        {showBack && (
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
      </View>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#2563eb",
    padding: 30,
    paddingTop: 50,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  backArrow: {
    color: "#fff",
    fontSize: 22,
    marginRight: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "#dbeafe",
    marginTop: 4,
  },
});
