import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from '@mui/material';
import React, { useEffect, useState } from 'react';

import type { Student } from './types';

interface Props {
  open: boolean;
  initial?: Partial<Student>;
  onClose: () => void;
  onSubmit: (data: { id?: number; name: string; age: number; grade: string }) => void;
  students?: Student[];
}

const StudentForm: React.FC<Props> = ({ open, initial = {}, onClose, onSubmit, students = [] }) => {
  const [name, setName] = useState(initial.name ?? '');
  const [age, setAge] = useState(initial.age ?? 0);
  const [grade, setGrade] = useState(initial.grade ?? '');
  const [errors, setErrors] = useState<{ name?: string; age?: string; grade?: string }>({});


  useEffect(() => {
    setName(initial.name ?? '');
    setAge(initial.age ?? 0);
    setGrade(initial.grade ?? '');
    setErrors({});
  }, [initial, open]);

  const validate = () => {
    const newErrors: typeof errors = {};
    if (!name.trim()) {
      newErrors.name = 'Tên sinh viên không được bỏ trống';
    } else if (students.some(s => s.name === name.trim() && s.id !== initial.id)) {
      newErrors.name = 'Tên sinh viên đã tồn tại';
    }
    if (isNaN(Number(age)) || Number(age) <= 0) {
      newErrors.age = 'Tuổi không được bỏ trống';
    }
    if (!grade.trim()) {
      newErrors.grade = 'Tên lớp học không được bỏ trống';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      id: initial.id,
      name: name.trim(),
      age: Number(age),
      grade: grade.trim(),
    });

    setName('');
    setAge(0);
    setGrade('');
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <form onSubmit={handleSubmit}>
        <DialogTitle>{initial.id ? 'Edit Student' : 'Add Student'}</DialogTitle>
        <DialogContent className="flex flex-col gap-[15px] space-y-4 !pt-2">
          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            autoFocus
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            label="Age"
            type="number"
            value={age}
            onChange={(e) => setAge(Number(e.target.value))}
            fullWidth
            error={!!errors.age}
            helperText={errors.age}
          />
          <TextField
            label="Grade"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            fullWidth
            placeholder="e.g. 10A1"
            error={!!errors.grade}
            helperText={errors.grade}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {initial.id ? 'Save' : 'Add'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default StudentForm;
