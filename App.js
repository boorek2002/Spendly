import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function FinancialTracker() {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Financial Tracker</Text>
        <Text style={styles.headerSubtitle}>Track your monthly finances</Text>
      </View>

      {/* Month Navigation */}
      <View style={styles.monthNav}>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <View style={styles.monthContainer}>
          <Text style={styles.monthText}>January</Text>
          <Text style={styles.yearText}>2025</Text>
        </View>
        <TouchableOpacity style={styles.navButton}>
          <Text style={styles.navButtonText}>{'>'}</Text>
        </TouchableOpacity>
      </View>

      {/* Balance Card */}
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Balance</Text>
        <Text style={styles.balanceAmount}>$4,600</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.incomeText}>Income: $5,800</Text>
          <Text style={styles.outcomeText}>Outcome: $1,200</Text>
        </View>
      </View>

      {/* Income Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.arrowIcon}>↗</Text>
            <Text style={styles.sectionTitle}>Income</Text>
          </View>
          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.itemRow}>
          <Text style={styles.itemLabel}>Salary</Text>
          <View style={styles.itemRight}>
            <Text style={styles.incomeAmount}>$5,000</Text>
            <TouchableOpacity style={styles.deleteButton}>
              <Text style={styles.deleteIcon}>🗑</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.itemRow}>
          <Text style={styles.itemLabel}>Freelance</Text>
          <View style={styles.itemRight}>
            <Text style={styles.incomeAmount}>$800</Text>
            <TouchableOpacity style={styles.deleteButton}>
              <Text style={styles.deleteIcon}>🗑</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Outcome Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.arrowIconDown}>↘</Text>
            <Text style={styles.sectionTitle}>Outcome</Text>
          </View>
          <TouchableOpacity style={styles.addButtonRed}>
            <Text style={styles.addButtonText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.itemRow}>
          <Text style={styles.itemLabel}>Rent</Text>
          <View style={styles.itemRight}>
            <Text style={styles.outcomeAmount}>$1,200</Text>
            <TouchableOpacity style={styles.deleteButton}>
              <Text style={styles.deleteIcon}>🗑</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* View History Button */}
      <TouchableOpacity style={styles.historyButton}>
        <Text style={styles.historyIcon}>📋</Text>
        <Text style={styles.historyText}>View History</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2563eb',
    padding: 30,
    paddingTop: 50,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#e0e7ff',
  },
  monthNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#ffffff',
  },
  navButton: {
    padding: 10,
  },
  navButtonText: {
    fontSize: 24,
    color: '#374151',
  },
  monthContainer: {
    alignItems: 'center',
  },
  monthText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  yearText: {
    fontSize: 16,
    color: '#9ca3af',
  },
  balanceCard: {
    backgroundColor: '#dcfce7',
    margin: 20,
    marginTop: 10,
    padding: 25,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#86efac',
  },
  balanceLabel: {
    fontSize: 16,
    color: '#059669',
    marginBottom: 5,
  },
  balanceAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#059669',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  incomeText: {
    fontSize: 16,
    color: '#059669',
    fontWeight: '600',
  },
  outcomeText: {
    fontSize: 16,
    color: '#dc2626',
    fontWeight: '600',
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrowIcon: {
    fontSize: 24,
    color: '#059669',
    marginRight: 8,
  },
  arrowIconDown: {
    fontSize: 24,
    color: '#dc2626',
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
  },
  addButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonRed: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemLabel: {
    fontSize: 18,
    color: '#374151',
  },
  itemRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },
  incomeAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#059669',
  },
  outcomeAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#dc2626',
  },
  deleteButton: {
    padding: 5,
  },
  deleteIcon: {
    fontSize: 20,
  },
  historyButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  historyIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  historyText: {
    fontSize: 18,
    color: '#374151',
    fontWeight: '600',
  },
});