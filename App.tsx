// --- App.js ---
import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Components
import Header from "./components/Header";
import BalanceCard from "./components/BalanceCard";
import SectionList from "./components/SectionList";
import MonthPickerModal from "./components/MonthPickerModal";
import AddEditModal from "./components/AddEditModal";
import ConfirmModal from "./components/ConfirmModal";
import ToastMessage from "./components/ToastMessage";

export default function App() {
  // --- Date setup ---
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const years = Array.from({ length: currentYear - 2000 + 1 }, (_, i) => 2000 + i);

  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [selectedYear, setSelectedYear] = useState(currentYear);

  // --- App states ---
  const [incomes, setIncomes] = useState([]);
  const [outcomes, setOutcomes] = useState([]);
  const [history, setHistory] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);

  const [showHistory, setShowHistory] = useState(false);
  const [loading, setLoading] = useState(false);

  // Modals
  const [monthPickerVisible, setMonthPickerVisible] = useState(false);
  const [pickerStep, setPickerStep] = useState("month");
  const [addEditVisible, setAddEditVisible] = useState(false);
  const [isIncome, setIsIncome] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Inputs
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");

  // Toast
  const [toast, setToast] = useState({ visible: false, message: "" });

  // --- Helpers ---
  const getStorageKey = () => `financialData_${selectedYear}_${selectedMonth}`;

  const parseAmount = (input) => {
    const normalized = input.replace(",", ".");
    const value = parseFloat(normalized);
    return isNaN(value) ? 0 : value;
  };

  // --- Load & Save ---
  useEffect(() => {
    loadData();
  }, [selectedMonth, selectedYear]);

  const loadData = async () => {
    setLoading(true);
    try {
      const savedMonthData = await AsyncStorage.getItem(getStorageKey());
      if (savedMonthData) {
        const { incomes, outcomes, lastUpdated } = JSON.parse(savedMonthData);
        setIncomes(incomes || []);
        setOutcomes(outcomes || []);
        setLastUpdated(lastUpdated || null);
      } else {
        setIncomes([]);
        setOutcomes([]);
        setLastUpdated(null);
      }

      const globalHistory = await AsyncStorage.getItem("financialHistory");
      if (globalHistory) setHistory(JSON.parse(globalHistory));
    } catch (e) {
      console.log("Load error:", e);
    }
    setTimeout(() => setLoading(false), 800);
  };

  const saveData = async (updatedIncomes, updatedOutcomes, updatedHistory) => {
    try {
      const monthData = {
        incomes: updatedIncomes,
        outcomes: updatedOutcomes,
        lastUpdated: new Date().toLocaleDateString(),
      };
      await AsyncStorage.setItem(getStorageKey(), JSON.stringify(monthData));
      await AsyncStorage.setItem("financialHistory", JSON.stringify(updatedHistory));
    } catch (e) {
      console.log("Save error:", e);
    }
  };

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => setToast({ visible: false, message: "" }), 1800);
  };

  // --- Actions ---
  const addTransaction = () => {
    if (!label.trim() || !amount.trim()) return;
    const parsedAmount = parseAmount(amount);
    const newTransaction = {
      id: Date.now().toString(),
      type: isIncome ? "income" : "outcome",
      label,
      amount: parsedAmount,
      date: `${monthNames[selectedMonth]} ${selectedYear}`,
    };

    let newIncomes = incomes;
    let newOutcomes = outcomes;
    if (isIncome) newIncomes = [...incomes, newTransaction];
    else newOutcomes = [...outcomes, newTransaction];

    const newHistory = [
      { action: "Added", ...newTransaction },
      ...history,
    ];

    setIncomes(newIncomes);
    setOutcomes(newOutcomes);
    setHistory(newHistory);
    setLastUpdated(new Date().toLocaleDateString());
    saveData(newIncomes, newOutcomes, newHistory);

    setAddEditVisible(false);
    setLabel("");
    setAmount("");
    showToast("✅ Saved!");
  };

  const editTransaction = () => {
    if (!label.trim() || !amount.trim()) return;
    const parsedAmount = parseAmount(amount);
    const updatedItem = { ...editItem, label, amount: parsedAmount };

    let newIncomes = incomes;
    let newOutcomes = outcomes;

    if (editItem.type === "income") {
      newIncomes = incomes.map((i) => (i.id === editItem.id ? updatedItem : i));
    } else {
      newOutcomes = outcomes.map((o) => (o.id === editItem.id ? updatedItem : o));
    }

    const newHistory = [
      { action: "Edited", ...updatedItem },
      ...history,
    ];

    setIncomes(newIncomes);
    setOutcomes(newOutcomes);
    setHistory(newHistory);
    setLastUpdated(new Date().toLocaleDateString());
    saveData(newIncomes, newOutcomes, newHistory);

    setAddEditVisible(false);
    setIsEditing(false);
    setLabel("");
    setAmount("");
    showToast("✅ Changes saved!");
  };

  const deleteTransaction = () => {
    const item = deleteTarget;
    if (!item) return;

    let newIncomes = incomes;
    let newOutcomes = outcomes;

    if (item.type === "income") {
      newIncomes = incomes.filter((i) => i.id !== item.id);
    } else {
      newOutcomes = outcomes.filter((o) => o.id !== item.id);
    }

    const newHistory = [
      { action: "Deleted", ...item },
      ...history,
    ];

    setIncomes(newIncomes);
    setOutcomes(newOutcomes);
    setHistory(newHistory);
    setLastUpdated(new Date().toLocaleDateString());
    saveData(newIncomes, newOutcomes, newHistory);

    setConfirmVisible(false);
    setDeleteTarget(null);
    showToast("🗑 Deleted!");
  };

  const totalIncome = incomes.reduce((sum, i) => sum + i.amount, 0);
  const totalOutcome = outcomes.reduce((sum, o) => sum + o.amount, 0);
  const balance = totalIncome - totalOutcome;

  const availableMonths =
    selectedYear === currentYear
      ? monthNames.slice(0, currentMonth + 1)
      : monthNames;

  // --- UI ---
  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      ) : !showHistory ? (
        <ScrollView>
          <Header
            title="Financial Tracker"
            subtitle="Track your monthly finances"
          />

          <TouchableOpacity
            style={styles.monthNav}
            onPress={() => {
              setPickerStep("month");
              setMonthPickerVisible(true);
            }}
          >
            <Text style={styles.monthText}>{monthNames[selectedMonth]}</Text>
            <Text style={styles.yearText}>{selectedYear}</Text>
          </TouchableOpacity>

          <BalanceCard
            balance={balance}
            totalIncome={totalIncome}
            totalOutcome={totalOutcome}
            lastUpdated={lastUpdated}
          />

          <SectionList
            title="Income"
            color="#059669"
            data={incomes}
            onAdd={() => {
              setIsIncome(true);
              setAddEditVisible(true);
              setIsEditing(false);
            }}
            onEdit={(item) => {
              setIsIncome(true);
              setEditItem(item);
              setLabel(item.label);
              setAmount(item.amount.toString());
              setIsEditing(true);
              setAddEditVisible(true);
            }}
            onDelete={(item) => {
              setDeleteTarget(item);
              setConfirmVisible(true);
            }}
          />

          <SectionList
            title="Outcome"
            color="#dc2626"
            data={outcomes}
            onAdd={() => {
              setIsIncome(false);
              setAddEditVisible(true);
              setIsEditing(false);
            }}
            onEdit={(item) => {
              setIsIncome(false);
              setEditItem(item);
              setLabel(item.label);
              setAmount(item.amount.toString());
              setIsEditing(true);
              setAddEditVisible(true);
            }}
            onDelete={(item) => {
              setDeleteTarget(item);
              setConfirmVisible(true);
            }}
          />

          <TouchableOpacity
            style={styles.historyButton}
            onPress={() => setShowHistory(true)}
          >
            <Text style={styles.historyIcon}>📋</Text>
            <Text style={styles.historyText}>View History</Text>
          </TouchableOpacity>
        </ScrollView>
      ) : (
        <View style={{ flex: 1 }}>
          <Header
            title="History"
            showBack
            onBack={() => setShowHistory(false)}
          />
          <ScrollView style={{ padding: 20 }}>
            {history.length === 0 ? (
              <Text style={{ textAlign: "center", color: "#6b7280" }}>
                No history yet
              </Text>
            ) : (
              // 🟢 UPDATED HISTORY LAYOUT BELOW 🟢
              history.map((h, i) => (
                <View key={i} style={styles.historyRow}>
                  <View style={{ flex: 2 }}>
                    <Text style={styles.historyAction}>
                      {h.action} {h.type === "income" ? "Income" : "Outcome"}
                    </Text>
                    <Text style={styles.historyLabel}>{h.label}</Text>
                  </View>
                  <View style={{ flex: 1, alignItems: "flex-end" }}>
                    <Text
                      style={[
                        styles.historyAmount,
                        { color: h.type === "income" ? "#059669" : "#dc2626" },
                      ]}
                    >
                      €{h.amount.toFixed(2)}
                    </Text>
                    <Text style={styles.historyDate}>{h.date}</Text>
                  </View>
                </View>
              ))
              // 🟢 END OF UPDATED SECTION 🟢
            )}
          </ScrollView>
        </View>
      )}

      {/* Modals */}
      <MonthPickerModal
        visible={monthPickerVisible}
        onClose={() => setMonthPickerVisible(false)}
        onMonthSelect={(m) => {
          setSelectedMonth(monthNames.indexOf(m));
          setPickerStep("year");
        }}
        onYearSelect={(y) => {
          setSelectedYear(y);
          setMonthPickerVisible(false);
        }}
        availableMonths={availableMonths}
        years={years}
        monthNames={monthNames}
        step={pickerStep}
        selectedMonth={selectedMonth}
        selectedYear={selectedYear}
      />

      <AddEditModal
        visible={addEditVisible}
        isIncome={isIncome}
        isEditing={isEditing}
        label={label}
        amount={amount}
        onChangeLabel={setLabel}
        onChangeAmount={setAmount}
        onSave={isEditing ? editTransaction : addTransaction}
        onClose={() => {
          setAddEditVisible(false);
          setIsEditing(false);
        }}
      />

      <ConfirmModal
        visible={confirmVisible}
        message="Are you sure you want to delete this transaction?"
        onConfirm={deleteTransaction}
        onCancel={() => setConfirmVisible(false)}
      />

      <ToastMessage message={toast.message} visible={toast.visible} />
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },
  loadingOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loadingText: { fontSize: 18, fontWeight: "600", color: "#111827" },
  monthNav: {
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
    margin: 20,
    borderRadius: 10,
  },
  monthText: { fontSize: 26, fontWeight: "bold", color: "#111827" },
  yearText: { fontSize: 16, color: "#6b7280" },
  historyButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    margin: 20,
    padding: 15,
    borderRadius: 10,
  },
  historyIcon: { fontSize: 18, marginRight: 8 },
  historyText: { fontSize: 16, fontWeight: "600" },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 10,
  },
  historyAction: {
    fontWeight: "600",
    color: "#111827",
    marginBottom: 2,
  },
  historyLabel: {
    color: "#374151",
    fontSize: 15,
  },
  historyAmount: {
    fontWeight: "bold",
    fontSize: 16,
  },
  historyDate: {
    color: "#9ca3af",
    fontSize: 13,
  },
});
