import React from 'react';
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
} from 'react-native';

import {formateDate} from '../utility/formateDate';

const TaskCard = ({item, onPress}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={styles.card}
      onPress={onPress}>
      <Text style={styles.sectionLabel}>
        Task Title
      </Text>

      <Text style={styles.title}>
        {item?.title}
      </Text>

      <Text style={styles.sectionLabel}>
        Description
      </Text>

      <Text style={styles.description}>
        {item?.description ||
          'No description added'}
      </Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Priority
        </Text>

        <Text
          style={[
            styles.badge,
            item?.priority === 'High'
              ? styles.high
              : item?.priority === 'Medium'
              ? styles.medium
              : styles.low,
          ]}>
          {item?.priority}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Status
        </Text>

        <Text
          style={[
            styles.status,
            {
              color: item?.completed
                ? '#10B981'
                : '#F59E0B',
            },
          ]}>
          {item?.completed
            ? 'Completed'
            : 'Pending'}
        </Text>
      </View>

      <View style={styles.infoRow}>
        <Text style={styles.infoLabel}>
          Due Date
        </Text>

        <Text style={styles.infoValue}>
          {item?.dueDate
            ? formateDate(item.dueDate)
            : 'Not Set'}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default TaskCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
  },

  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    marginBottom: 6,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 18,
  },

  description: {
    fontSize: 15,
    color: '#4B5563',
    lineHeight: 22,
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },

  infoLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },

  infoValue: {
    fontSize: 15,
    color: '#111827',
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    color: '#fff',
    overflow: 'hidden',
  },

  high: {
    backgroundColor: '#EF4444',
  },

  medium: {
    backgroundColor: '#F59E0B',
  },

  low: {
    backgroundColor: '#10B981',
  },

  status: {
    fontWeight: '600',
    fontSize: 15,
  },
});