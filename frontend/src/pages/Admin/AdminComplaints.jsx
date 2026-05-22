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
  TablePagination,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  MenuItem,
  Card,
  CardContent,
  Avatar,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  Visibility,
  Assignment,
  CheckCircle,
  HourglassEmpty,
  Error as ErrorIcon,
  TrendingUp,
} from '@mui/icons-material';
import axiosInstance from '../../api/axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const AdminComplaints = () => {
  const [complaints, setComplaints] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [openAssignDialog, setOpenAssignDialog] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [assignedTo, setAssignedTo] = useState('');
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    resolved: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [complaintsRes, usersRes] = await Promise.all([
        axiosInstance.get('/complaints/'),
        axiosInstance.get('/auth/users/'),
      ]);

      const complaintData = complaintsRes.data.results || complaintsRes.data;
      setComplaints(complaintData);
      setUsers(usersRes.data.results || usersRes.data);

      setStats({
        total: complaintData.length,
        pending: complaintData.filter(c => c.status === 'PENDING').length,
        inProgress: complaintData.filter(c => c.status === 'IN_PROGRESS').length,
        resolved: complaintData.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length,
      });
    } catch (error) {
      toast.error('Failed to fetch data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewComplaint = (complaint) => {
    setSelectedComplaint(complaint);
    setOpenViewDialog(true);
  };

  const handleAssignComplaint = (complaint) => {
    setSelectedComplaint(complaint);
    setAssignedTo(complaint.assigned_to || '');
    setOpenAssignDialog(true);
  };

  const handleSubmitAssignment = async () => {
    try {
      await axiosInstance.post(`/complaints/${selectedComplaint.id}/assign/`, {
        assigned_to: assignedTo,
      });
      toast.success('Complaint assigned successfully');
      fetchData();
      setOpenAssignDialog(false);
    } catch (error) {
      toast.error('Failed to assign complaint');
      console.error(error);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      PENDING: 'warning',
      IN_PROGRESS: 'info',
      RESOLVED: 'success',
      CLOSED: 'default',
    };
    return colors[status] || 'default';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      LOW: 'success',
      MEDIUM: 'warning',
      HIGH: 'error',
      URGENT: 'error',
    };
    return colors[priority] || 'default';
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Complaint Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Track and resolve student complaints
          </Typography>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#3b82f6', width: 48, height: 48 }}>
                  <ErrorIcon />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {stats.total}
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
                  <HourglassEmpty />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Pending
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#f59e0b">
                    {stats.pending}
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
                  <TrendingUp />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    In Progress
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#3b82f6">
                    {stats.inProgress}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ bgcolor: '#f0fdf4' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#10b981', width: 48, height: 48 }}>
                  <CheckCircle />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Resolved
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#10b981">
                    {stats.resolved}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Complaints Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell><strong>Ticket No.</strong></TableCell>
              <TableCell><strong>Title</strong></TableCell>
              <TableCell><strong>Filed By</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell align="center"><strong>Priority</strong></TableCell>
              <TableCell align="center"><strong>Status</strong></TableCell>
              <TableCell><strong>Assigned To</strong></TableCell>
              <TableCell><strong>Date</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {complaints
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((complaint) => (
                <TableRow key={complaint.id} hover>
                  <TableCell>
                    <strong>{complaint.ticket_number}</strong>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="medium">
                      {complaint.title}
                    </Typography>
                  </TableCell>
                  <TableCell>{complaint.filed_by_name}</TableCell>
                  <TableCell>
                    <Chip label={complaint.category} size="small" variant="outlined" />
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={complaint.priority}
                      size="small"
                      color={getPriorityColor(complaint.priority)}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={complaint.status.replace('_', ' ')}
                      size="small"
                      color={getStatusColor(complaint.status)}
                    />
                  </TableCell>
                  <TableCell>
                    {complaint.assigned_to_name || (
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() => handleAssignComplaint(complaint)}
                      >
                        Assign
                      </Button>
                    )}
                  </TableCell>
                  <TableCell>
                    {format(new Date(complaint.created_at), 'MMM dd, yyyy')}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" onClick={() => handleViewComplaint(complaint)}>
                      <Visibility fontSize="small" />
                    </IconButton>
                    {!complaint.assigned_to && (
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => handleAssignComplaint(complaint)}
                      >
                        <Assignment fontSize="small" />
                      </IconButton>
                    )}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={complaints.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* View Complaint Dialog */}
      <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>Complaint Details</DialogTitle>
        <DialogContent>
          {selectedComplaint && (
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Ticket Number</Typography>
                <Typography variant="h6">{selectedComplaint.ticket_number}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Status</Typography>
                <Box mt={0.5}>
                  <Chip
                    label={selectedComplaint.status.replace('_', ' ')}
                    color={getStatusColor(selectedComplaint.status)}
                  />
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Title</Typography>
                <Typography variant="body1" fontWeight="bold">{selectedComplaint.title}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Description</Typography>
                <Typography variant="body2">{selectedComplaint.description}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Category</Typography>
                <Typography variant="body2">{selectedComplaint.category}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Priority</Typography>
                <Box mt={0.5}>
                  <Chip
                    label={selectedComplaint.priority}
                    size="small"
                    color={getPriorityColor(selectedComplaint.priority)}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Filed By</Typography>
                <Typography variant="body2">{selectedComplaint.filed_by_name}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Assigned To</Typography>
                <Typography variant="body2">{selectedComplaint.assigned_to_name || 'Not Assigned'}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Filed On</Typography>
                <Typography variant="body2">
                  {format(new Date(selectedComplaint.created_at), 'PPpp')}
                </Typography>
              </Grid>
              {selectedComplaint.resolution && (
                <Grid item xs={12}>
                  <Typography variant="caption" color="text.secondary">Resolution</Typography>
                  <Paper sx={{ p: 2, mt: 1, bgcolor: '#f0fdf4' }}>
                    <Typography variant="body2">{selectedComplaint.resolution}</Typography>
                  </Paper>
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Assign Complaint Dialog */}
      <Dialog open={openAssignDialog} onClose={() => setOpenAssignDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Assign Complaint</DialogTitle>
        <DialogContent>
          <Box mt={2}>
            <FormControl fullWidth>
              <InputLabel>Assign To</InputLabel>
              <Select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                label="Assign To"
              >
                {users
                  .filter(u => ['ADMIN', 'SUPER_ADMIN', 'TEACHER'].includes(u.role))
                  .map((user) => (
                    <MenuItem key={user.id} value={user.id}>
                      {user.first_name} {user.last_name} ({user.role})
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenAssignDialog(false)}>Cancel</Button>
          <Button onClick={handleSubmitAssignment} variant="contained">
            Assign
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminComplaints;