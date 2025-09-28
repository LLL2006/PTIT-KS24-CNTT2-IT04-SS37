import { RootState } from "../../store";

export const selectFilteredSortedStudents = (state: RootState) => {
  const { list, search, gradeFilter, sortBy, sortDir } = state.students;
  let out = [...list];

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    out = out.filter((s) => s.name.toLowerCase().includes(q));
  }
  if (gradeFilter !== "all") {
    out = out.filter((s) => s.grade === gradeFilter);
  }

  out.sort((a, b) => {
    if (sortBy === "name") {
      const r = a.name.localeCompare(b.name);
      return sortDir === "asc" ? r : -r;
    } else {
      const r = a.age - b.age;
      return sortDir === "asc" ? r : -r;
    }
  });

  return out;
};

export const selectGrades = (state: RootState) =>
  Array.from(new Set(state.students.list.map((s) => s.grade))).sort();
