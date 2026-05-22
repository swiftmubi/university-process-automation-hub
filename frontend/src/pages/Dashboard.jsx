import React, { useEffect, useState } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  LinearProgress,
} from '@mui/material';
import {
  People,
  School,
  Report,
  Notifications,
  TrendingUp,
  CheckCircle,
} from '@mui/icons-material';
import axiosInstance from '../api/axios';
import LoadingSpinner from '../components/common/LoadingSpinner';

const StatCard = ({ title, value, icon, color, subtitle }) => (
  <Card sx={{ height: '100%', background: `linear-gradient(135deg, ${color}22 0%, ${color}11 100%)` }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="flex-start">
        <Box>
          <Typography color="text.secondary" variant="body2" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h4" fontWeight="bold" color={color}>
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="caption" color="text.secondary">
              {subtitle}
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            backgroundColor: color,
            borderRadius: 2,
            p: 1,
            color: '#fff',
          }}
        >
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axiosInstance.get('/dashboard/stats/');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Dashboard
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Welcome back! Here's what's happening today.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Students"
            value={stats?.total_students || 0}
            icon={<People />}
            color="#3b82f6"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Courses"
            value={stats?.total_courses || 0}
            icon={<School />}
            color="#10b981"
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Complaints"
            value={stats?.complaints?.total || 0}
            icon={<Report />}
            color="#f59e0b"
            subtitle={`${stats?.complaints?.pending || 0} pending`}
          />
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Notifications"
            value={stats?.unread_notifications || 0}
            icon={<Notifications />}
            color="#ef4444"
            subtitle="Unread"
          />
        </Grid>

        {/* Attendance Today */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Attendance Today
            </Typography>
            <Box mt={2}>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">Present</Typography>
                <Typography variant="body2" fontWeight="bold" color="success.main">
                  {stats?.attendance_today?.present || 0}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={
                  stats?.attendance_today?.total
                    ? (stats.attendance_today.present / stats.attendance_today.total) * 100
                    : 0
                }
                sx={{ height: 8, borderRadius: 4, backgroundColor: '#e5e7eb' }}
              />
              
              <Box display="flex" justifyContent="space-between" mt={2} mb={1}>
                <Typography variant="body2">Absent</Typography>
                <Typography variant="body2" fontWeight="bold" color="error.main">
                  {stats?.attendance_today?.absent || 0}
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={
                  stats?.attendance_today?.total
                    ? (stats.attendance_today.absent / stats.attendance_today.total) * 100
                    : 0
                }
                color="error"
                sx={{ height: 8, borderRadius: 4, backgroundColor: '#e5e7eb' }}
              />
            </Box>
          </Paper>
        </Grid>

        {/* Quick Stats */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Quick Stats
            </Typography>
            <Box mt={2}>
              <Box display="flex" alignItems="center" justifyContent="space-between" py={1.5}>
                <Box display="flex" alignItems="center" gap={1}>
                  <CheckCircle color="success" fontSize="small" />
                  <Typography variant="body2">Resolved Complaints</Typography>
                </Box>
                <Typography variant="h6" fontWeight="bold">
                  {stats?.complaints?.resolved || 0}
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" justifyContent="space-between" py={1.5}>
                <Box display="flex" alignItems="center" gap={1}>
                  <TrendingUp color="info" fontSize="small" />
                  <Typography variant="body2">In Progress</Typography>
                </Box>
                <Typography variant="h6" fontWeight="bold">
                  {stats?.complaints?.in_progress || 0}
                </Typography>
              </Box>

              <Box display="flex" alignItems="center" justifyContent="space-between" py={1.5}>
                <Box display="flex" alignItems="center" gap={1}>
                  <School color="primary" fontSize="small" />
                  <Typography variant="body2">Departments</Typography>
                </Box>
                <Typography variant="h6" fontWeight="bold">
                  {stats?.total_departments || 0}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;