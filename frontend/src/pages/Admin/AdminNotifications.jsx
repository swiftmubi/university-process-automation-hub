import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Chip,
  IconButton,
  Button,
  Divider,
  Badge,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  MenuItem,
  Card,
  CardContent,
} from '@mui/material';
import {
  Notifications,
  Email,
  Sms,
  PhoneAndroid,
  MarkEmailRead,
  Delete,
  Send,
  NotificationsActive,
} from '@mui/icons-material';
import axiosInstance from '../../api/axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { toast } from 'react-toastify';
import { formatDistanceToNow } from 'date-fns';

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openSendDialog, setOpenSendDialog] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
  });
  const [formData, setFormData] = useState({
    type: 'IN_APP',
    title: '',
    message: '',
    recipient_role: 'ALL',
  });

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await axiosInstance.get('/notifications/');
      const notifData = response.data.results || response.data;
      setNotifications(notifData);

      setStats({
        total: notifData.length,
        unread: notifData.filter(n => !n.is_read).length,
      });
    } catch (error) {
      toast.error('Failed to fetch notifications');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await axiosInstance.post(`/notifications/${id}/read/`);
      fetchNotifications();
    } catch (error) {
      toast.error('Failed to mark as read');
      console.error(error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await axiosInstance.post('/notifications/mark-all-read/');
      toast.success('All notifications marked as read');
      fetchNotifications();
    } catch (error) {
      toast.error('Failed to mark all as read');
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/notifications/${id}/delete/`);
      toast.success('Notification deleted');
      fetchNotifications();
    } catch (error) {
      toast.error('Failed to delete notification');
      console.error(error);
    }
  };

  const handleSendBulkNotification = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post('/notifications/bulk-create/', formData);
      toast.success('Notifications sent successfully');
      setOpenSendDialog(false);
      setFormData({
        type: 'IN_APP',
        title: '',
        message: '',
        recipient_role: 'ALL',
      });
    } catch (error) {
      toast.error('Failed to send notifications');
      console.error(error);
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      EMAIL: <Email />,
      SMS: <Sms />,
      PUSH: <PhoneAndroid />,
      IN_APP: <Notifications />,
    };
    return icons[type] || <Notifications />;
  };

  const getNotificationColor = (type) => {
    const colors = {
      EMAIL: '#3b82f6',
      SMS: '#10b981',
      PUSH: '#f59e0b',
      IN_APP: '#8b5cf6',
    };
    return colors[type] || '#6b7280';
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Notifications
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {stats.unread} unread notification{stats.unread !== 1 ? 's' : ''}
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button variant="outlined" onClick={handleMarkAllAsRead} disabled={stats.unread === 0}>
            Mark All as Read
          </Button>
          <Button variant="contained" startIcon={<Send />} onClick={() => setOpenSendDialog(true)}>
            Send Notification
          </Button>
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#8b5cf6', width: 48, height: 48 }}>
                  <Notifications />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Total Notifications
                  </Typography>
                  <Typography variant="h5" fontWeight="bold">
                    {stats.total}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card sx={{ bgcolor: '#eff6ff' }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Avatar sx={{ bgcolor: '#3b82f6', width: 48, height: 48 }}>
                  <NotificationsActive />
                </Avatar>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Unread
                  </Typography>
                  <Typography variant="h5" fontWeight="bold" color="#3b82f6">
                    {stats.unread}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Notifications List */}
      <Paper>
        <List sx={{ width: '100%' }}>
          {notifications.length === 0 ? (
            <Box p={4} textAlign="center">
              <Notifications sx={{ fontSize: 64, color: '#cbd5e1', mb: 2 }} />
              <Typography variant="h6" color="text.secondary">
                No notifications yet
              </Typography>
            </Box>
          ) : (
            notifications.map((notification, index) => (
              <React.Fragment key={notification.id}>
                <ListItem
                  alignItems="flex-start"
                  sx={{
                    backgroundColor: notification.is_read ? 'transparent' : '#f0f9ff',
                    '&:hover': { backgroundColor: '#f8fafc' },
                  }}
                  secondaryAction={
                    <Box display="flex" gap={1}>
                      {!notification.is_read && (
                        <IconButton
                          edge="end"
                          onClick={() => handleMarkAsRead(notification.id)}
                          title="Mark as read"
                        >
                          <MarkEmailRead fontSize="small" />
                        </IconButton>
                      )}
                      <IconButton
                        edge="end"
                        onClick={() => handleDelete(notification.id)}
                        color="error"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  }
                >
                  <ListItemAvatar>
                    <Badge
                      variant="dot"
                      color="primary"
                      invisible={notification.is_read}
                      overlap="circular"
                    >
                      <Avatar sx={{ bgcolor: getNotificationColor(notification.type) }}>
                        {getNotificationIcon(notification.type)}
                      </Avatar>
                    </Badge>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1} mb={0.5}>
                        <Typography
                          variant="subtitle2"
                          fontWeight={notification.is_read ? 'normal' : 'bold'}
                        >
                          {notification.title}
                        </Typography>
                        <Chip label={notification.type} size="small" variant="outlined" />
                      </Box>
                    }
                    secondary={
                      <React.Fragment>
                        <Typography
                          component="span"
                          variant="body2"
                          color="text.primary"
                          display="block"
                          sx={{ mb: 1 }}
                        >
                          {notification.message}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {formatDistanceToNow(new Date(notification.sent_at), {
                            addSuffix: true,
                          })}
                        </Typography>
                      </React.Fragment>
                    }
                  />
                </ListItem>
                {index < notifications.length - 1 && <Divider variant="inset" component="li" />}
              </React.Fragment>
            ))
          )}
        </List>
      </Paper>

      {/* Send Bulk Notification Dialog */}
      <Dialog open={openSendDialog} onClose={() => setOpenSendDialog(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSendBulkNotification}>
          <DialogTitle>Send Bulk Notification</DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Notification Type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  required
                >
                  <MenuItem value="IN_APP">In-App</MenuItem>
                  <MenuItem value="EMAIL">Email</MenuItem>
                  <MenuItem value="SMS">SMS</MenuItem>
                  <MenuItem value="PUSH">Push Notification</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Recipients"
                  value={formData.recipient_role}
                  onChange={(e) => setFormData({ ...formData, recipient_role: e.target.value })}
                  required
                >
                  <MenuItem value="ALL">All Users</MenuItem>
                  <MenuItem value="ADMIN">Admins Only</MenuItem>
                  <MenuItem value="TEACHER">Teachers Only</MenuItem>
                  <MenuItem value="STUDENT">Students Only</MenuItem>
                  <MenuItem value="STAFF">Staff Only</MenuItem>
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Message"
                  multiline
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenSendDialog(false)}>Cancel</Button>
            <Button type="submit" variant="contained" startIcon={<Send />}>
              Send
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default AdminNotifications;