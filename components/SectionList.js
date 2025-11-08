// --- SectionList.js ---
import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function SectionList({
  title,
  color,
  data,
  onAdd,
  onEdit,
  onDelete,
}) {
  return (
    <View style={styles.section}>
      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color }]}>{title}</Text>
        <TouchableOpacity
          onPress={onAdd}
          style={[
            styles.addButton,
            { backgroundColor: color === "#dc2626" ? "#dc2626" : "#059669" },
          ]}
        >
          <Text style={styles.addButtonText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      {/* Section Items */}
      {data.length === 0 ? (
        <Text style={styles.emptyText}>No records yet</Text>
      ) : (
        data.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <Text style={styles.itemLabel}>{item.label}</Text>
            <View style={styles.itemRight}>
              <Text
                style={[
                  styles.amount,
                  { color: color === "#dc2626" ? "#dc2626" : "#059669" },
                ]}
              >
                €{item.amount.toFixed(2)}
              </Text>
              <TouchableOpacity onPress={() => onEdit(item)}>
                <Text style={styles.editIcon}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onDelete(item)}>
                <Text style={styles.deleteIcon}>🗑</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginHorizontal: 20, marginBottom: 20 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: { fontSize: 22, fontWeight: "bold" },
  addButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  emptyText: {
    color: "#9ca3af",
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 10,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginTop: 8,
  },
  itemLabel: { fontSize: 18, color: "#374151" },
  itemRight: { flexDirection: "row", alignItems: "center", gap: 10 },
  amount: { fontWeight: "bold" },
  deleteIcon: { fontSize: 18 },
  editIcon: { fontSize: 18 },
});
