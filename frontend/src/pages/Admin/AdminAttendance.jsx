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
  Avatar,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  CloudUpload,
  Download,
  CheckCircle,
  Cancel,
  Schedule,
  PieChart as PieChartIcon,
  CalendarToday,
  Edit,
} from '@mui/icons-material';
import axiosInstance from '../../api/axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { format } from 'date-fns';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip as RechartsTooltip } from 'recharts';

const COLORS = ['#10b981', '#ef4444', '#f59e0b', '#3b82f6'];

const AdminAttendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [stats, setStats] = useState({
    present: 0,
    absent: 0,
    late: 0,
    excused: 0,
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
      const courseData = response.data.results || response.data;
      setCourses(courseData);
      if (courseData.length > 0) {
        setSelectedCourse(courseData[0].id);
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
      const excused = records.filter(r => r.status === 'EXCUSED').length;

      setStats({
        present,
        absent,
        late,
        excused,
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
      toast.info('Uploading file...');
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
      EXCUSED: <CheckCircle fontSize="small" />,
    };
    return icons[status];
  };

  const chartData = [
    { name: 'Present', value: stats.present, color: '#10b981' },
    { name: 'Absent', value: stats.absent, color: '#ef4444' },
    { name: 'Late', value: stats.late, color: '#f59e0b' },
    { name: 'Excused', value: stats.excused, color: '#3b82f6' },
  ].filter(item => item.value > 0);

  if (loading && !selectedCourse) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Attendance Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Track and manage student attendance records
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button variant="outlined" startIcon={<Download />}>
            Export Report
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
          <Card sx={{ bgcolor: '#f0fdf4' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#10b981', width: 48, height: 48 }}>
                  <CheckCircle />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Present
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#10b981">
                    {stats.present}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stats.total > 0 ? `${((stats.present / stats.total) * 100).toFixed(1)}%` : '0%'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fef2f2' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#ef4444', width: 48, height: 48 }}>
                  <Cancel />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Absent
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#ef4444">
                    {stats.absent}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stats.total > 0 ? `${((stats.absent / stats.total) * 100).toFixed(1)}%` : '0%'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#fffbeb' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#f59e0b', width: 48, height: 48 }}>
                  <Schedule />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Late
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#f59e0b">
                    {stats.late}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stats.total > 0 ? `${((stats.late / stats.total) * 100).toFixed(1)}%` : '0%'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#eff6ff' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#3b82f6', width: 48, height: 48 }}>
                  <CalendarToday />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#3b82f6">
                    {stats.total}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Students
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} mb={3}>
        {/* Filters */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Select Course</InputLabel>
                  <Select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    label="Select Course"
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
        </Grid>

        {/* Pie Chart */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, height: '100%' }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom align="center">
              Attendance Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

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
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <LoadingSpinner message="Loading attendance..." />
                </TableCell>
              </TableRow>
            ) : attendanceRecords.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Box py={4}>
                    <CalendarToday sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
                    <Typography color="text.secondary">
                      No attendance records found for selected date
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              attendanceRecords.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>
                    <strong>{record.student?.registration_number}</strong>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: '#3b82f6' }}>
                        {record.student_name?.charAt(0)}
                      </Avatar>
                      {record.student_name}
                    </Box>
                  </TableCell>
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
                  <TableCell align="center">
                    <Tooltip title="Edit Status">
                      <IconButton size="small">
                        <Edit fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default AdminAttendance;