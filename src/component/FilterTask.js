import React from 'react';
import {View, TouchableOpacity, Text, StyleSheet} from 'react-native';

const FilterTask = ({filterItems = [], filter, OnPressFilter}) => {
  return (
    <View style={styles.filterRow}>
      {filterItems.map(type => (
        <TouchableOpacity
          key={type}
          onPress={()=>OnPressFilter(type)}
          style={[
            styles.filterBtn,
            filter === type && styles.activeFilter,
          ]}>
          <Text
            style={{
              color: filter === type ? '#fff' : '#000',
              fontWeight: '600',
            }}>
            {type.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default FilterTask;

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  filterBtn: {
    flex: 1,
    padding: 10,
    marginHorizontal: 4,
    borderRadius: 8,
    backgroundColor: '#eee',
    alignItems: 'center',
  },

  activeFilter: {
    backgroundColor: '#4F46E5',
  },
});