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
  IconButton,
  Switch,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  MenuItem,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  PlayArrow,
  Psychology,
} from '@mui/icons-material';
import axiosInstance from '../api/axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { toast } from 'react-toastify';

const AutomationRules = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    trigger_type: 'ATTENDANCE_LOW',
    action_type: 'SEND_EMAIL',
    is_active: true,
  });

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      const response = await axiosInstance.get('/automation/rules/');
      setRules(response.data.results || response.data);
    } catch (error) {
      toast.error('Failed to fetch automation rules');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (id, currentStatus) => {
    try {
      await axiosInstance.post(`/automation/rules/${id}/toggle/`);
      toast.success(`Rule ${!currentStatus ? 'activated' : 'deactivated'}`);
      fetchRules();
    } catch (error) {
      toast.error('Failed to toggle rule');
      console.error(error);
    }
  };

  const handleTest = async (id) => {
    try {
      await axiosInstance.post(`/automation/rules/${id}/test/`);
      toast.success('Test execution completed');
    } catch (error) {
      toast.error('Test execution failed');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this rule?')) {
      try {
        await axiosInstance.delete(`/automation/rules/${id}/`);
        toast.success('Rule deleted successfully');
        fetchRules();
      } catch (error) {
        toast.error('Failed to delete rule');
        console.error(error);
      }
    }
  };

  const triggerTypes = [
    { value: 'ATTENDANCE_LOW', label: 'Low Attendance' },
    { value: 'GRADE_LOW', label: 'Low Grade' },
    { value: 'DEADLINE_APPROACHING', label: 'Deadline Approaching' },
    { value: 'NEW_ENROLLMENT', label: 'New Enrollment' },
    { value: 'COMPLAINT_FILED', label: 'Complaint Filed' },
  ];

  const actionTypes = [
    { value: 'SEND_EMAIL', label: 'Send Email' },
    { value: 'SEND_SMS', label: 'Send SMS' },
    { value: 'SEND_NOTIFICATION', label: 'Send Notification' },
    { value: 'CREATE_ALERT', label: 'Create Alert' },
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Automation Rules
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Manage automated workflows and triggers
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={() => setOpenDialog(true)}>
          Add Rule
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell><strong>Rule Name</strong></TableCell>
              <TableCell><strong>Trigger</strong></TableCell>
              <TableCell><strong>Action</strong></TableCell>
              <TableCell><strong>Created By</strong></TableCell>
              <TableCell align="center"><strong>Status</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rules.map((rule) => (
              <TableRow key={rule.id} hover>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Psychology color="primary" fontSize="small" />
                    <Box>
                      <Typography variant="body2" fontWeight="bold">
                        {rule.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {rule.description}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip label={rule.trigger_type.replace('_', ' ')} size="small" color="info" />
                </TableCell>
                <TableCell>
                  <Chip label={rule.action_type.replace('_', ' ')} size="small" variant="outlined" />
                </TableCell>
                <TableCell>{rule.created_by_name}</TableCell>
                <TableCell align="center">
                  <Switch
                    checked={rule.is_active}
                    onChange={() => handleToggle(rule.id, rule.is_active)}
                    color="success"
                  />
                </TableCell>
                <TableCell align="center">
                  <IconButton size="small" onClick={() => handleTest(rule.id)} title="Test Rule">
                    <PlayArrow fontSize="small" color="success" />
                  </IconButton>
                  <IconButton size="small">
                    <Edit fontSize="small" />
                  </IconButton>
                  <IconButton size="small" color="error" onClick={() => handleDelete(rule.id)}>
                    <Delete fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Rule Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create Automation Rule</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Rule Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Trigger Type"
                value={formData.trigger_type}
                onChange={(e) => setFormData({ ...formData, trigger_type: e.target.value })}
              >
                {triggerTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                select
                label="Action Type"
                value={formData.action_type}
                onChange={(e) => setFormData({ ...formData, action_type: e.target.value })}
              >
                {actionTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained">Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AutomationRules;