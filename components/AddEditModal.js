// --- AddEditModal.js ---
import React from "react";
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function AddEditModal({
  visible,
  isIncome,
  isEditing,
  label,
  amount,
  onChangeLabel,
  onChangeAmount,
  onSave,
  onClose,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>
            {isEditing
              ? "Edit Transaction"
              : `Add ${isIncome ? "Income" : "Outcome"}`}
          </Text>

          <TextInput
            placeholder="Label (e.g. Salary, Rent)"
            style={styles.input}
            value={label}
            onChangeText={onChangeLabel}
            placeholderTextColor="#6b7280"
          />

          <TextInput
            placeholder="Amount (e.g. 10.50)"
            style={[styles.input, { fontWeight: "bold" }]}
            value={amount}
            onChangeText={onChangeAmount}
            keyboardType="decimal-pad"
            placeholderTextColor="#6b7280"
          />

          <TouchableOpacity onPress={onSave} style={styles.saveButton}>
            <Text style={styles.saveText}>{isEditing ? "Save" : "Add"}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    backgroundColor: "#fff",
    borderRadius: 12,
    width: "85%",
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#f3f4f6",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    color: "#111827",
    fontSize: 16,
  },
  saveButton: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 5,
  },
  saveText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  cancelButton: {
    backgroundColor: "#6b7280",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },
  cancelText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
