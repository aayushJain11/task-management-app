import React, { useState, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { filterItems } from '../data/dummyTasks';
import FilterTask from '../component/FilterTask';
import DashboardStats from '../component/DashboardStats';
import { useDispatch, useSelector } from 'react-redux';
import { setTasks } from '../redux/taskSlice';
import { getTasks } from '../storage/taskStorage';
import TaskCard from '../component/TaskCard';

const DashboardScreen = () => {
  const navigation = useNavigation();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const tasks = useSelector(state => state.tasks.tasks || []);
  const dispatch = useDispatch();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const tasks = await getTasks();
    dispatch(setTasks(tasks));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchFilter =
        filter === 'all'
          ? true
          : filter === 'pending'
          ? !task.completed
          : task.completed;

      return matchSearch && matchFilter;
    });
  }, [search, filter, tasks]);

  const onClickFab = () => {
    navigation.navigate('AddEditTask');
  };

  const onPressFilter = type => {
    setFilter(type);
  };

  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.filter(t => !t.completed).length;

  const renderCard = ({item}) => {
  return (
    <TaskCard
      item={item}
      onPress={() =>
        navigation.navigate(
          'TaskDetails',
          {
            task: item,
          },
        )
      }
    />
  );
};
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Task Manager</Text>

      <Text style={styles.subHeading}>Manage your daily tasks</Text>

      <DashboardStats total={total} pending={pending} completed={completed} />

      <TextInput
        placeholder="Search tasks..."
        value={search}
        onChangeText={setSearch}
        style={styles.search}
        placeholderTextColor={'black'}
      />

      <FilterTask
        filterItems={filterItems}
        filter={filter}
        OnPressFilter={onPressFilter}
      />

      {filteredTasks.length === 0 ? (
        <View style={styles.empty}>
          <Text>No tasks found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id.toString()}
          renderItem={renderCard}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={onClickFab}>
        <Text style={styles.plus}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DashboardScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 10,
  },

  subHeading: {
    color: '#666',
    marginTop: 5,
    marginBottom: 15,
  },

  search: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },

  fab: {
    position: 'absolute',
    right: 25,
    bottom: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  plus: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },

  empty: {
    marginTop: 50,
    alignItems: 'center',
  },
});