import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, CircularProgress } from "@mui/material";
import StudentForm from "./features/students/StudentForm";
import StudentList from "./features/students/StudentList";
import StudentSearchSortFilter from "./features/students/StudentSearchSortFilter";

import {
  addStudentApi,
  editStudentApi,
  deleteStudentApi,
  setSearch,
  setGradeFilter,
  setSort,
  clearFilters,
  fetchStudents,
} from "./features/students/studentsSlice";

import { selectFilteredSortedStudents, selectGrades } from "./features/students/selector";
import type { Student } from "./features/students/studentsSlice";
import type { RootState, AppDispatch } from "./store";

const App: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const students = useSelector(selectFilteredSortedStudents);
  const grades = useSelector(selectGrades);
  const { search, gradeFilter, sortBy, sortDir, loading, error } = useSelector(
    (state: RootState) => state.students
  );

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<Partial<Student> | undefined>(undefined);

  useEffect(() => {
    dispatch(fetchStudents());
  }, [dispatch]);

  const handleAddClick = () => {
    setEditing(undefined);
    setOpenForm(true);
  };

  const handleSubmit = (data: { id?: number; name: string; age: number; grade: string }) => {
    if (data.id) {
      dispatch(editStudentApi(data as Student));
    } else {
      dispatch(addStudentApi({ name: data.name, age: data.age, grade: data.grade }));
    }
    setOpenForm(false);
  };

  const handleEdit = (s: Student) => {
    setEditing(s);
    setOpenForm(true);
  };

  const handleDeleteClick = (id: number) => {
    if (confirm("Xác nhận xóa học sinh?")) {
      dispatch(deleteStudentApi(id));
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">🎓 Student Manager</h1>

      <div className="flex gap-4 mb-4">
        <Button variant="contained" color="primary" onClick={handleAddClick}>
          Add Student
        </Button>
      </div>

      <StudentSearchSortFilter
        search={search}
        gradeFilter={gradeFilter}
        sortBy={sortBy}
        sortDir={sortDir}
        grades={grades}
        onSearchChange={(v) => dispatch(setSearch(v))}
        onGradeChange={(v) => dispatch(setGradeFilter(v))}
        onSortChange={(by, dir) => dispatch(setSort({ by, dir }))}
        onClear={() => dispatch(clearFilters())}
      />

      {loading && (
        <div className="flex justify-center items-center py-10">
          <CircularProgress />
        </div>
      )}
      {error && <p className="text-red-500 text-center">Error: {error}</p>}

      {!loading && !error && (
        <div className="mt-6">
          <StudentList students={students} onEdit={handleEdit} onDelete={handleDeleteClick} />
        </div>
      )}

      <StudentForm
        open={openForm}
        initial={editing}
        onClose={() => setOpenForm(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;
