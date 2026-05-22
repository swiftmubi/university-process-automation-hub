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
  Chip,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
} from '@mui/material';
import {
  CloudUpload,
  Download,
  CheckCircle,
  Cancel,
  Schedule,
} from '@mui/icons-material';
import axiosInstance from '../api/axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const Attendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [stats, setStats] = useState({
    present: 0,
    absent: 0,
    late: 0,
    total: 0,
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse && selectedDate) {
      fetchAttendance();
    }
  }, [selectedCourse, selectedDate]);

  const fetchCourses = async () => {
    try {
      const response = await axiosInstance.get('/students/courses/');
      setCourses(response.data.results || response.data);
      if (response.data.length > 0) {
        setSelectedCourse(response.data[0].id);
      }
    } catch (error) {
      console.error('Failed to fetch courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAttendance = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get('/attendance/records/', {
        params: {
          course: selectedCourse,
          date: selectedDate,
        },
      });
      const records = response.data.results || response.data;
      setAttendanceRecords(records);
      
      // Calculate stats
      const present = records.filter(r => r.status === 'PRESENT').length;
      const absent = records.filter(r => r.status === 'ABSENT').length;
      const late = records.filter(r => r.status === 'LATE').length;
      
      setStats({
        present,
        absent,
        late,
        total: records.length,
      });
    } catch (error) {
      toast.error('Failed to fetch attendance');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('import_type', 'attendance');

    try {
      await axiosInstance.post('/attendance/upload/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      toast.success('File uploaded successfully. Processing...');
      fetchAttendance();
    } catch (error) {
      toast.error('Failed to upload file');
      console.error(error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PRESENT: 'success',
      ABSENT: 'error',
      LATE: 'warning',
      EXCUSED: 'info',
    };
    return colors[status] || 'default';
  };

  const getStatusIcon = (status) => {
    const icons = {
      PRESENT: <CheckCircle fontSize="small" />,
      ABSENT: <Cancel fontSize="small" />,
      LATE: <Schedule fontSize="small" />,
    };
    return icons[status];
  };

  if (loading && !selectedCourse) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold">
          Attendance Management
        </Typography>
        <Box display="flex" gap={2}>
          <Button variant="outlined" startIcon={<Download />}>
            Export
          </Button>
          <Button
            variant="contained"
            component="label"
            startIcon={<CloudUpload />}
          >
            Import Excel
            <input type="file" hidden accept=".xlsx,.xls" onChange={handleFileUpload} />
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#10b98122' }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">Present</Typography>
              <Typography variant="h4" fontWeight="bold" color="#10b981">
                {stats.present}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {stats.total > 0 ? `${((stats.present / stats.total) * 100).toFixed(1)}%` : '0%'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#ef444422' }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">Absent</Typography>
              <Typography variant="h4" fontWeight="bold" color="#ef4444">
                {stats.absent}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {stats.total > 0 ? `${((stats.absent / stats.total) * 100).toFixed(1)}%` : '0%'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#f59e0b22' }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">Late</Typography>
              <Typography variant="h4" fontWeight="bold" color="#f59e0b">
                {stats.late}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {stats.total > 0 ? `${((stats.late / stats.total) * 100).toFixed(1)}%` : '0%'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#3b82f622' }}>
            <CardContent>
              <Typography color="text.secondary" variant="body2">Total</Typography>
              <Typography variant="h4" fontWeight="bold" color="#3b82f6">
                {stats.total}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Students
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Course</InputLabel>
              <Select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                label="Course"
              >
                {courses.map((course) => (
                  <MenuItem key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Date"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </Paper>

      {/* Attendance Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell><strong>Student ID</strong></TableCell>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Department</strong></TableCell>
              <TableCell align="center"><strong>Status</strong></TableCell>
              <TableCell><strong>Remarks</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <LoadingSpinner message="Loading attendance..." />
                </TableCell>
              </TableRow>
            ) : attendanceRecords.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  <Typography color="text.secondary">No attendance records found</Typography>
                </TableCell>
              </TableRow>
            ) : (
              attendanceRecords.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>{record.student?.registration_number}</TableCell>
                  <TableCell>{record.student_name}</TableCell>
                  <TableCell>{record.student?.department_name || 'N/A'}</TableCell>
                  <TableCell align="center">
                    <Chip
                      icon={getStatusIcon(record.status)}
                      label={record.status}
                      size="small"
                      color={getStatusColor(record.status)}
                    />
                  </TableCell>
                  <TableCell>{record.remarks || '-'}</TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Attendance;