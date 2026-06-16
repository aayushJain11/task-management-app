import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const DashboardStats = ({total, pending, completed}) => {
  return (
    <View style={styles.statsContainer}>
      <View style={styles.statBox}>
        <Text style={styles.statNumber}>{total}</Text>
        <Text>Total</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>{pending}</Text>
        <Text>Pending</Text>
      </View>

      <View style={styles.statBox}>
        <Text style={styles.statNumber}>{completed}</Text>
        <Text>Completed</Text>
      </View>
    </View>
  );
};

export default DashboardStats;

const styles = StyleSheet.create({
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  statBox: {
    flex: 1,
    backgroundColor: '#fff',
    marginHorizontal: 5,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 3, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOpacity: 0.1,
    shadowOffset: {width: 0, height: 2},
    shadowRadius: 4,
  },

  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },

  label: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
});
