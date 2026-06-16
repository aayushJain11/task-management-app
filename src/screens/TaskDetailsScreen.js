import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';

import {useDispatch, useSelector} from 'react-redux';
import {deleteTask, toggleTaskStatus} from '../redux/taskSlice';
import {saveTasks} from '../storage/taskStorage';

const TaskDetailsScreen = ({route, navigation}) => {
  const {task} = route?.params;
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks.tasks);

  const liveTask = useSelector(state =>
    state.tasks.tasks.find(t => t.id === task.id),
  );

  if (!liveTask) {
    return (
      <View style={styles.container}>
        <Text>Task not found</Text>
      </View>
    );
  }

 const handleDelete = () => {
  Alert.alert(
    'Delete Task',
    'Are you sure you want to delete this task?',
    [
      {
        text: 'Cancel',
        style: 'cancel',
      },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          dispatch(deleteTask(liveTask.id));

          const updatedTasks = tasks.filter(
            item => item.id !== liveTask.id,
          );

          await saveTasks(updatedTasks);

          navigation.goBack();
        },
      },
    ],
  );
};

const onPressMarkCompleted = async () => {
  dispatch(toggleTaskStatus(liveTask.id));

  const updatedTasks = tasks.map(item =>
    item.id === liveTask.id
      ? {
          ...item,
          completed: !item.completed,
        }
      : item,
  );

  await saveTasks(updatedTasks);
};

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{liveTask.title}</Text>

        <Text style={styles.description}>
          {liveTask.description}
        </Text>

        {/* PRIORITY */}
        <View style={styles.row}>
          <Text style={styles.label}>Priority</Text>

          <Text
            style={[
              styles.badge,
              liveTask.priority === 'High'
                ? styles.high
                : liveTask.priority === 'Medium'
                ? styles.medium
                : styles.low,
            ]}>
            {liveTask.priority}
          </Text>
        </View>

        {/* STATUS */}
        <View style={styles.row}>
          <Text style={styles.label}>Status</Text>

          <Text
            style={{
              fontWeight: '600',
              color: liveTask.completed ? 'green' : 'orange',
            }}>
            {liveTask.completed ? 'Completed' : 'Pending'}
          </Text>
        </View>

        {/* DUE DATE */}
        {liveTask.dueDate && (
          <View style={styles.row}>
            <Text style={styles.label}>Due Date</Text>

            <Text>
              {new Date(liveTask.dueDate).toDateString()}
            </Text>
          </View>
        )}
      </View>

      {/* TOGGLE COMPLETE */}
      <TouchableOpacity
        onPress={onPressMarkCompleted}
        style={[
          styles.completeButton,
          {
            backgroundColor: liveTask.completed
              ? '#F59E0B'
              : '#10B981',
          },
        ]}>
        <Text style={styles.buttonText}>
          {liveTask.completed
            ? 'Mark as Pending'
            : 'Mark as Complete'}
        </Text>
      </TouchableOpacity>

      {/* EDIT */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() =>
          navigation.navigate('AddEditTask', {
            task: liveTask,
          })
        }>
        <Text style={styles.buttonText}>Edit Task</Text>
      </TouchableOpacity>

      {/* DELETE */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={handleDelete}>
        <Text style={styles.buttonText}>Delete Task</Text>
      </TouchableOpacity>
    </View>
  );
};

export default TaskDetailsScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 4,
  },

  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },

  description: {
    color: '#666',
    marginBottom: 20,
    lineHeight: 22,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },

  label: {
    fontWeight: '600',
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

  completeButton: {
    padding: 15,
    borderRadius: 12,
    marginTop: 25,
    alignItems: 'center',
  },

  editButton: {
    backgroundColor: '#4F46E5',
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
    alignItems: 'center',
  },

  deleteButton: {
    backgroundColor: '#EF4444',
    padding: 15,
    borderRadius: 12,
    marginTop: 12,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});