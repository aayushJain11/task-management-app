import React, { useLayoutEffect, useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Alert,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, updateTask } from '../redux/taskSlice';
import { formateDate } from '../utility/formateDate';
import { saveTasks } from '../storage/taskStorage';

const AddEditTaskScreen = ({ route, navigation }) => {
  const task = route?.params?.task;
  const dispatch = useDispatch();
  const taskList = useSelector(state => state.tasks.tasks);

  const isEdit = !!task;

  const [title, setTitle] = useState(task?.title || '');
  const [errors, setErrors] = useState({});
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState(task?.priority || 'Medium');

  const [dueDate, setDueDate] = useState(
    task?.dueDate ? new Date(task.dueDate) : null,
  );
  const [showDatePicker, setShowDatePicker] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEdit ? 'Edit Task' : 'Add Task',
    });
  }, [navigation, isEdit]);

  const handleDateChange = (event, selectedDate) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };
  const validate = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = 'Task title is required';
    }

    if (!description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (!dueDate) {
      newErrors.dueDate = 'Please select a due date';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    if (isEdit) {
      const updatedTask = {
        ...task,
        id: task.id,
        title,
        description,
        priority,
        dueDate: dueDate.toISOString(),
      };

      dispatch(updateTask(updatedTask));

      const updatedTasks = taskList?.map(item =>
        item.id === updatedTask.id ? updatedTask : item,
      );

      await saveTasks(updatedTasks);

      navigation.popToTop();
    } else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        priority,
        completed: false,
        dueDate: dueDate.toISOString(),
      };

      dispatch(addTask(newTask));

      const updatedTasks = [...taskList, newTask];

      await saveTasks(updatedTasks);

      navigation.goBack();
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.label}>Task Title</Text>

      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="Enter task title"
        placeholderTextColor="#9CA3AF"
        style={styles.input}
      />
      {errors.title && <Text style={styles.errorText}>{errors.title}</Text>}

      <Text style={styles.label}>Description</Text>

      <TextInput
        value={description}
        onChangeText={setDescription}
        placeholder="Enter description"
        placeholderTextColor="#9CA3AF"
        multiline
        style={[styles.input, styles.descriptionInput]}
      />
      {errors.description && (
        <Text style={styles.errorText}>{errors.description}</Text>
      )}

      <Text style={styles.label}>Priority</Text>

      <View style={styles.priorityContainer}>
        {['Low', 'Medium', 'High'].map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.priorityButton,
              priority === item && styles.selectedPriority,
            ]}
            onPress={() => setPriority(item)}
          >
            <Text
              style={[
                styles.priorityText,
                priority === item && {
                  color: '#fff',
                },
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Due Date</Text>

      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.dateText}>
          {dueDate ? formateDate(dueDate) : 'Choose Date'}{' '}
        </Text>
      </TouchableOpacity>
      {errors.dueDate && <Text style={styles.errorText}>{errors.dueDate}</Text>}

      {showDatePicker && (
        <DateTimePicker
          value={dueDate || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
        />
      )}

      <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
        <Text style={styles.saveText}>
          {isEdit ? 'Update Task' : 'Save Task'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default AddEditTaskScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 25,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 12,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  descriptionInput: {
    height: 120,
    textAlignVertical: 'top',
  },

  priorityContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },

  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#4F46E5',
    marginHorizontal: 4,
    alignItems: 'center',
  },

  selectedPriority: {
    backgroundColor: '#4F46E5',
  },

  priorityText: {
    fontWeight: '600',
  },

  dateButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 15,
    marginTop: 8,
  },

  dateText: {
    color: '#111827',
    fontSize: 15,
  },

  saveButton: {
    backgroundColor: '#4F46E5',
    marginTop: 30,
    marginBottom: 40,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 2,
  },
});
