import { createSlice } from '@reduxjs/toolkit';


const initialState = {
  tasks: [],
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setTasks: (state, action) => {
      state.tasks = action.payload;
    },

    addTask: (state, action) => {
      state.tasks.push(action.payload);
    },

    updateTask: (state, action) => {
      const index = state.tasks.findIndex(t => t.id === action.payload.id);

      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },

    deleteTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },

    toggleTaskStatus: (state, action) => {
      const index = state.tasks.findIndex(
        t => String(t.id) === String(action.payload),
      );

      if (index !== -1) {
        state.tasks[index].completed = !state.tasks[index].completed;
      }
    },
  },
});

export const { setTasks, addTask, updateTask, deleteTask, toggleTaskStatus } =
  taskSlice.actions;

export default taskSlice.reducer;
