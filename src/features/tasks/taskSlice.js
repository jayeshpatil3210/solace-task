import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  list: [],
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/todos?_limit=10");
    return res.data.map(t => ({
      id: t.id,
      title: t.title,
      status: t.completed ? "DONE" : "TODO"
    }));
  }
);

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.list.push({
        id: Date.now(),
        title: action.payload,
        status: "TODO"
      });
    },
    updateTask: (state, action) => {
      const { id, title } = action.payload;
      const t = state.list.find(x => x.id === id);
      if (t) t.title = title;
    },
    deleteTask: (state, action) => {
      state.list = state.list.filter(t => t.id !== action.payload);
    },
    moveTask: (state, action) => {
      const { id, status } = action.payload;
      const t = state.list.find(x => x.id === id);
      if (t) t.status = status;
    },
    reorderTask: (state, action) => {
      const { status, from, to } = action.payload; // indexes within the column
      if (from === to) return;
      // Get tasks of that status in current order
      const items = state.list.filter(t => t.status === status);
      // Defensive checks
      if (from < 0 || to < 0 || from >= items.length || to >= items.length) return;
      const moved = items.splice(from, 1)[0];
      items.splice(to, 0, moved);
      // Rebuild state.list replacing items of this status in their original positions order
      let idx = 0;
      state.list = state.list.map(t => {
        if (t.status === status) {
          const replacement = items[idx];
          idx++;
          return replacement;
        }
        return t;
      });
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchTasks.pending, state => {
        state.loading = true;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchTasks.rejected, state => {
        state.loading = false;
        state.error = "Something broke...";
      });
  }
});

export const { addTask, updateTask, deleteTask, moveTask, reorderTask } = taskSlice.actions;
export default taskSlice.reducer;