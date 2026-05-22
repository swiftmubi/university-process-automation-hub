import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Switch,
  FormControlLabel,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  School,
  Person,
  EventNote,
  Group,
  TrendingUp,
} from '@mui/icons-material';
import axiosInstance from '../../api/axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    department: '',
    credits: 3,
    semester: 'FALL',
    year: new Date().getFullYear(),
    teacher: '',
    description: '',
    is_active: true,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [coursesRes, deptsRes, teachersRes] = await Promise.all([
        axiosInstance.get('/students/courses/'),
        axiosInstance.get('/students/departments/'),
        axiosInstance.get('/auth/users/?role=TEACHER'),
      ]);

      const courseData = coursesRes.data.results || coursesRes.data;
      setCourses(courseData);
      setDepartments(deptsRes.data.results || deptsRes.data);
      setTeachers(teachersRes.data.results || teachersRes.data);

      // Calculate stats
      setStats({
        total: courseData.length,
        active: courseData.filter(c => c.is_active).length,
        inactive: courseData.filter(c => !c.is_active).length,
      });
    } catch (error) {
      toast.error('Failed to fetch data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDialog = (course = null) => {
    if (course) {
      setSelectedCourse(course);
      setFormData({
        code: course.code,
        name: course.name,
        department: course.department,
        credits: course.credits,
        semester: course.semester,
        year: course.year,
        teacher: course.teacher || '',
        description: course.description || '',
        is_active: course.is_active,
      });
    } else {
      setSelectedCourse(null);
      setFormData({
        code: '',
        name: '',
        department: '',
        credits: 3,
        semester: 'FALL',
        year: new Date().getFullYear(),
        teacher: '',
        description: '',
        is_active: true,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedCourse(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (selectedCourse) {
        await axiosInstance.put(`/students/courses/${selectedCourse.id}/`, formData);
        toast.success('Course updated successfully');
      } else {
        await axiosInstance.post('/students/courses/', formData);
        toast.success('Course created successfully');
      }
      fetchData();
      handleCloseDialog();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Operation failed');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await axiosInstance.delete(`/students/courses/${id}/`);
        toast.success('Course deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete course');
        console.error(error);
      }
    }
  };

  const getSemesterColor = (semester) => {
    const colors = {
      FALL: 'error',
      SPRING: 'success',
      SUMMER: 'warning',
    };
    return colors[semester] || 'default';
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Course Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage all academic courses and their details
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpenDialog()}>
          Add Course
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#3b82f6', width: 56, height: 56 }}>
                  <School sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Courses
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {stats.total}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#10b981', width: 56, height: 56 }}>
                  <TrendingUp sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Active Courses
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {stats.active}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#f59e0b', width: 56, height: 56 }}>
                  <Group sx={{ fontSize: 32 }} />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Departments
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {departments.length}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Courses Grid */}
      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid item xs={12} sm={6} md={4} key={course.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flexGrow: 1 }}>
                <Box display="flex" justifyContent="space-between" alignItems="start" mb={2}>
                  <Box>
                    <Chip
                      label={course.semester}
                      size="small"
                      color={getSemesterColor(course.semester)}
                      sx={{ mb: 1 }}
                    />
                    <Chip label={course.year} size="small" variant="outlined" sx={{ ml: 1 }} />
                  </Box>
                  {!course.is_active && (
                    <Chip label="Inactive" size="small" color="error" />
                  )}
                </Box>

                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {course.name}
                </Typography>

                <Typography variant="body2" color="primary" fontWeight="bold" gutterBottom>
                  {course.code}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Box display="flex" flexDirection="column" gap={1.5}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <School fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {course.department_name || 'No Department'}
                    </Typography>
                  </Box>

                  <Box display="flex" alignItems="center" gap={1}>
                    <Person fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {course.teacher_name || 'No Teacher Assigned'}
                    </Typography>
                  </Box>

                  <Box display="flex" alignItems="center" gap={1}>
                    <EventNote fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {course.credits} Credit Hours
                    </Typography>
                  </Box>
                </Box>

                {course.description && (
                  <Typography variant="caption" color="text.secondary" display="block" mt={2}>
                    {course.description.substring(0, 100)}
                    {course.description.length > 100 && '...'}
                  </Typography>
                )}
              </CardContent>

              <CardActions sx={{ justifyContent: 'flex-end', px: 2, pb: 2 }}>
                <IconButton size="small" color="primary" onClick={() => handleOpenDialog(course)}>
                  <Edit fontSize="small" />
                </IconButton>
                <IconButton size="small" color="error" onClick={() => handleDelete(course.id)}>
                  <Delete fontSize="small" />
                </IconButton>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {courses.length === 0 && (
        <Paper sx={{ p: 6, textAlign: 'center' }}>
          <School sx={{ fontSize: 80, color: '#cbd5e1', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No courses found
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
            sx={{ mt: 2 }}
          >
            Create First Course
          </Button>
        </Paper>
      )}

      {/* Add/Edit Course Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>
            {selectedCourse ? 'Edit Course' : 'Add New Course'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Course Code"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Credit Hours"
                  type="number"
                  value={formData.credits}
                  onChange={(e) => setFormData({ ...formData, credits: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Course Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Department</InputLabel>
                  <Select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    label="Department"
                  >
                    {departments.map((dept) => (
                      <MenuItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel>Teacher</InputLabel>
                  <Select
                    value={formData.teacher}
                    onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                    label="Teacher"
                  >
                    <MenuItem value="">
                      <em>None</em>
                    </MenuItem>
                    {teachers.map((teacher) => (
                      <MenuItem key={teacher.id} value={teacher.id}>
                        {teacher.first_name} {teacher.last_name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth required>
                  <InputLabel>Semester</InputLabel>
                  <Select
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    label="Semester"
                  >
                    <MenuItem value="FALL">Fall</MenuItem>
                    <MenuItem value="SPRING">Spring</MenuItem>
                    <MenuItem value="SUMMER">Summer</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Year"
                  type="number"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.is_active}
                      onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                      color="success"
                    />
                  }
                  label="Active"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained">
              {selectedCourse ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default AdminCourses;