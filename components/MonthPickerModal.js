// --- MonthPickerModal.js ---
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
} from "react-native";

export default function MonthPickerModal({
  visible,
  onClose,
  onMonthSelect,
  onYearSelect,
  availableMonths,
  years,
  monthNames,
  step, // "month" or "year"
  selectedMonth,
  selectedYear,
}) {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.box}>
          {step === "month" ? (
            <>
              <Text style={styles.title}>Select Month</Text>
              <ScrollView>
                {availableMonths.map((m) => (
                  <TouchableOpacity
                    key={m}
                    style={[
                      styles.item,
                      monthNames.indexOf(m) === selectedMonth && styles.active,
                    ]}
                    onPress={() => onMonthSelect(m)}
                  >
                    <Text style={styles.itemText}>{m}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          ) : (
            <>
              <Text style={styles.title}>Select Year</Text>
              <ScrollView>
                {years.map((y) => (
                  <TouchableOpacity
                    key={y}
                    style={[styles.item, y === selectedYear && styles.active]}
                    onPress={() => onYearSelect(y)}
                  >
                    <Text style={styles.itemText}>{y}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </>
          )}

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
    maxHeight: "80%",
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  active: {
    backgroundColor: "#dbeafe",
  },
  itemText: { fontSize: 16, color: "#111827" },
  cancelButton: {
    backgroundColor: "#6b7280",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  cancelText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
