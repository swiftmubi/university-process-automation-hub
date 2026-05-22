import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  Email,
  Phone,
} from '@mui/icons-material';
import axiosInstance from '../api/axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { toast } from 'react-toastify';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axiosInstance.get('/students/profiles/');
      setStudents(response.data.results || response.data);
    } catch (error) {
      toast.error('Failed to fetch students');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (student) => {
    setSelectedStudent(student);
    setOpenDialog(true);
  };

  const filteredStudents = students.filter((student) =>
    student.registration_number?.toLowerCase().includes(search.toLowerCase()) ||
    student.user?.first_name?.toLowerCase().includes(search.toLowerCase()) ||
    student.user?.last_name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Students Management
        </Typography>
        <Button variant="contained" startIcon={<Add />}>
          Add Student
        </Button>
      </Box>

      <Paper sx={{ p: 2, mb: 3 }}>
        <TextField
          fullWidth
          placeholder="Search by registration number, name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell><strong>Reg. No.</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Department</strong></TableCell>
              <TableCell><strong>Batch</strong></TableCell>
              <TableCell><strong>CGPA</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id} hover>
                <TableCell>{student.registration_number}</TableCell>
                <TableCell>
                  {student.user?.first_name} {student.user?.last_name}
                </TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Email fontSize="small" color="action" />
                    {student.user?.email}
                  </Box>
                </TableCell>
                <TableCell>{student.department_name || 'N/A'}</TableCell>
                <TableCell>
                  <Chip label={student.batch} size="small" color="primary" />
                </TableCell>
                <TableCell>
                  <Chip
                    label={student.cgpa}
                    size="small"
                    color={student.cgpa >= 3.0 ? 'success' : 'warning'}
                  />
                </TableCell>
                <TableCell align="center">
                  <IconButton size="small" onClick={() => handleViewDetails(student)}>
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error">
                    <Delete fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Student Details Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Student Details</DialogTitle>
        <DialogContent>
          {selectedStudent && (
            <Box>
              <Typography><strong>Name:</strong> {selectedStudent.user?.first_name} {selectedStudent.user?.last_name}</Typography>
              <Typography><strong>Email:</strong> {selectedStudent.user?.email}</Typography>
              <Typography><strong>Phone:</strong> {selectedStudent.user?.phone}</Typography>
              <Typography><strong>Registration:</strong> {selectedStudent.registration_number}</Typography>
              <Typography><strong>Department:</strong> {selectedStudent.department_name}</Typography>
              <Typography><strong>Batch:</strong> {selectedStudent.batch}</Typography>
              <Typography><strong>CGPA:</strong> {selectedStudent.cgpa}</Typography>
              <Typography><strong>Semester:</strong> {selectedStudent.current_semester}</Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Students;