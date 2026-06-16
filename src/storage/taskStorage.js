import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'TASKS';

export const saveTasks = async tasks => {
  try {
    await AsyncStorage.setItem(
      TASKS_KEY,
      JSON.stringify(tasks),
    );
  } catch (error) {
    console.log('Save Tasks Error:', error);
  }
};

export const getTasks = async () => {
  try {
    const data = await AsyncStorage.getItem(TASKS_KEY);

    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Get Tasks Error:', error);
    return [];
  }
};