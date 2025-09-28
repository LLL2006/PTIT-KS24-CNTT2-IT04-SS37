// src/features/students/studentsSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface Student {
  id: number; // dùng number cho đồng nhất với API
  name: string;
  age: number;
  grade: string;
}

interface StudentsState {
  list: Student[];
  loading: boolean;
  error?: string;
  search: string;
  gradeFilter: string;
  sortBy: "name" | "age";
  sortDir: "asc" | "desc";
}

const initialState: StudentsState = {
  list: [],
  loading: false,
  error: undefined,
  search: "",
  gradeFilter: "all",
  sortBy: "name",
  sortDir: "asc",
};

export const addStudentApi = createAsyncThunk<
  Student,
  Omit<Student, "id">
>("students/addStudentApi", async (payload) => {
  const res = await axios.post<Student>("http://localhost:8080/students", payload);
  return res.data;
});

export const editStudentApi = createAsyncThunk<
  Student,
  Student
>("students/editStudentApi", async (payload) => {
  const res = await axios.put<Student>(
    `http://localhost:8080/students/${payload.id}`,
    payload
  );
  return res.data;
});

export const deleteStudentApi = createAsyncThunk<
  number,
  number
>("students/deleteStudentApi", async (id) => {
  await axios.delete(`http://localhost:8080/students/${id}`);
  return id;
});

export const fetchStudents = createAsyncThunk<Student[]>(
  "students/fetchStudents",
  async () => {
    const res = await axios.get<Student[]>("http://localhost:8080/students");
    return res.data;
  }
);

const studentsSlice = createSlice({
  name: "students",
  initialState, 
  reducers: {
    addStudent: (state, action: PayloadAction<Omit<Student, "id">>) => {
      const id = Date.now(); 
      state.list.unshift({ id, ...action.payload });
    },
    editStudent: (state, action: PayloadAction<Student>) => {
      state.list = state.list.map((s) =>
        s.id === action.payload.id ? action.payload : s
      );
    },
    deleteStudent: (state, action: PayloadAction<number>) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setGradeFilter: (state, action: PayloadAction<string>) => {
      state.gradeFilter = action.payload;
    },
    setSort: (
      state,
      action: PayloadAction<{ by: "name" | "age"; dir: "asc" | "desc" }>
    ) => {
      state.sortBy = action.payload.by;
      state.sortDir = action.payload.dir;
    },
    clearFilters: (state) => {
      state.search = "";
      state.gradeFilter = "all";
      state.sortBy = "name";
      state.sortDir = "asc";
    },
  },
  extraReducers: (builder) => {
  builder
    .addCase(fetchStudents.pending, (state) => {
      state.loading = true;
      state.error = undefined;
    })
    .addCase(fetchStudents.fulfilled, (state, action) => {
      state.loading = false;
      state.list = action.payload;
    })
    .addCase(fetchStudents.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    })

    .addCase(addStudentApi.fulfilled, (state, action) => {
      state.list.unshift(action.payload);
    })

    .addCase(editStudentApi.fulfilled, (state, action) => {
      state.list = state.list.map((s) =>
        s.id === action.payload.id ? action.payload : s
      );
    })

    .addCase(deleteStudentApi.fulfilled, (state, action) => {
      state.list = state.list.filter((s) => s.id !== action.payload);
    });
},
});

export const {
  addStudent,
  editStudent,
  deleteStudent,
  setSearch,
  setGradeFilter,
  setSort,
  clearFilters,
} = studentsSlice.actions;

export default studentsSlice.reducer;
