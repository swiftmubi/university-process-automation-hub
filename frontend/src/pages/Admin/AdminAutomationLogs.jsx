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
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Card,
  CardContent,
  Avatar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Visibility,
  CheckCircle,
  Error as ErrorIcon,
  Psychology,
  TrendingUp,
} from '@mui/icons-material';
import axiosInstance from '../../api/axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { format } from 'date-fns';

const AdminAutomationLogs = () => {
  const [logs, setLogs] = useState([]);
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);
  const [filterRule, setFilterRule] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [stats, setStats] = useState({
    total: 0,
    successful: 0,
    failed: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [logsRes, rulesRes] = await Promise.all([
        axiosInstance.get('/automation/logs/'),
        axiosInstance.get('/automation/rules/'),
      ]);

      const logsData = logsRes.data.results || logsRes.data;
      setLogs(logsData);
      setRules(rulesRes.data.results || rulesRes.data);

      setStats({
        total: logsData.length,
        successful: logsData.filter(l => l.status === 'SUCCESS').length,
        failed: logsData.filter(l => l.status === 'FAILED').length,
      });
    } catch (error) {
      toast.error('Failed to fetch automation logs');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleViewLog = (log) => {
    setSelectedLog(log);
    setOpenViewDialog(true);
  };

  const filteredLogs = logs.filter((log) => {
    const matchesRule = filterRule === 'ALL' || log.rule === parseInt(filterRule);
    const matchesStatus = filterStatus === 'ALL' || log.status === filterStatus;
    return matchesRule && matchesStatus;
  });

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
            Automation Execution Logs
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Track automation rule execution history
          </Typography>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#8b5cf6', width: 48, height: 48 }}>
                  <Psychology />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Executions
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
          <Card sx={{ bgcolor: '#f0fdf4' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#10b981', width: 48, height: 48 }}>
                  <CheckCircle />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Successful
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#10b981">
                    {stats.successful}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stats.total > 0
                      ? `${((stats.successful / stats.total) * 100).toFixed(1)}%`
                      : '0%'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: '#fef2f2' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#ef4444', width: 48, height: 48 }}>
                  <ErrorIcon />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Failed
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#ef4444">
                    {stats.failed}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stats.total > 0
                      ? `${((stats.failed / stats.total) * 100).toFixed(1)}%`
                      : '0%'}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Filter by Rule</InputLabel>
              <Select
                value={filterRule}
                onChange={(e) => setFilterRule(e.target.value)}
                label="Filter by Rule"
              >
                <MenuItem value="ALL">All Rules</MenuItem>
                {rules.map((rule) => (
                  <MenuItem key={rule.id} value={rule.id}>
                    {rule.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Filter by Status</InputLabel>
              <Select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                label="Filter by Status"
              >
                <MenuItem value="ALL">All Status</MenuItem>
                <MenuItem value="SUCCESS">Success</MenuItem>
                <MenuItem value="FAILED">Failed</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Logs Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f8fafc' }}>
              <TableCell><strong>Rule Name</strong></TableCell>
              <TableCell><strong>Target User</strong></TableCell>
              <TableCell align="center"><strong>Status</strong></TableCell>
              <TableCell><strong>Executed At</strong></TableCell>
              <TableCell align="center"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredLogs
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((log) => (
                <TableRow key={log.id} hover>
                  <TableCell>
                    <Box display="flex" alignItems="center" gap={1}>
                      <Psychology color="primary" fontSize="small" />
                      <Typography variant="body2" fontWeight="medium">
                        {log.rule_name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{log.target_user_name || 'System'}</TableCell>
                  <TableCell align="center">
                    <Chip
                      icon={log.status === 'SUCCESS' ? <CheckCircle fontSize="small" /> : <ErrorIcon fontSize="small" />}
                      label={log.status}
                      size="small"
                      color={log.status === 'SUCCESS' ? 'success' : 'error'}
                    />
                  </TableCell>
                  <TableCell>
                    {format(new Date(log.triggered_at), 'MMM dd, yyyy HH:mm:ss')}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton size="small" onClick={() => handleViewLog(log)}>
                      <Visibility fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredLogs.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* View Log Dialog */}
      <Dialog open={openViewDialog} onClose={() => setOpenViewDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Execution Log Details</DialogTitle>
        <DialogContent>
          {selectedLog && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Rule Name</Typography>
                <Typography variant="body1" fontWeight="bold">{selectedLog.rule_name}</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Status</Typography>
                <Box mt={0.5}>
                  <Chip
                    label={selectedLog.status}
                    color={selectedLog.status === 'SUCCESS' ? 'success' : 'error'}
                  />
                </Box>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="caption" color="text.secondary">Target User</Typography>
                <Typography variant="body2">{selectedLog.target_user_name || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Executed At</Typography>
                <Typography variant="body2">
                  {format(new Date(selectedLog.triggered_at), 'PPpp')}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" color="text.secondary">Result</Typography>
                <Paper sx={{ p: 2, mt: 1, bgcolor: '#f8fafc' }}>
                  <pre style={{ margin: 0, fontSize: 12, whiteSpace: 'pre-wrap' }}>
                    {JSON.stringify(selectedLog.result, null, 2)}
                  </pre>
                </Paper>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenViewDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminAutomationLogs;