// --- BalanceCard.js ---
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function BalanceCard({ balance, totalIncome, totalOutcome, lastUpdated }) {
  return (
    <View style={styles.balanceCard}>
      <Text style={styles.balanceLabel}>Balance</Text>
      <Text style={styles.balanceAmount}>€{balance.toFixed(2)}</Text>

      <View style={styles.summaryRow}>
        <Text style={styles.incomeText}>Income: €{totalIncome.toFixed(2)}</Text>
        <Text style={styles.outcomeText}>Outcome: €{totalOutcome.toFixed(2)}</Text>
      </View>

      {lastUpdated ? (
        <Text style={styles.lastUpdated}>
          Last updated: {lastUpdated}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  balanceCard: {
    backgroundColor: "#dcfce7",
    margin: 20,
    padding: 25,
    borderRadius: 15,
  },
  balanceLabel: { fontSize: 16, color: "#059669" },
  balanceAmount: { fontSize: 42, fontWeight: "bold", color: "#059669" },
  summaryRow: { flexDirection: "row", justifyContent: "space-between" },
  incomeText: { color: "#059669" },
  outcomeText: { color: "#dc2626" },
  lastUpdated: {
    marginTop: 10,
    fontSize: 14,
    color: "#6b7280",
    textAlign: "right",
  },
});
