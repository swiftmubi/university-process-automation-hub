import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Avatar,
  Card,
  CardContent,
  Divider,
  Chip,
  IconButton,
} from '@mui/material';
import {
  Edit,
  Save,
  Camera,
  Person,
  Email,
  Phone,
  Badge as BadgeIcon,
  Cancel,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Profile = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: user?.first_name || '',
    last_name: user?.last_name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleSave = () => {
    toast.success('Profile updated successfully!');
    setEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      first_name: user?.first_name || '',
      last_name: user?.last_name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    });
    setEditing(false);
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      SUPER_ADMIN: 'error',
      ADMIN: 'warning',
      TEACHER: 'info',
      STUDENT: 'success',
      STAFF: 'default',
    };
    return colors[role] || 'default';
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={3}>
        My Profile
      </Typography>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ textAlign: 'center', py: 4 }}>
              <Box position="relative" display="inline-block">
                <Avatar
                  sx={{
                    width: 120,
                    height: 120,
                    bgcolor: '#3b82f6',
                    fontSize: 48,
                    mb: 2,
                  }}
                >
                  {user?.first_name?.charAt(0)}
                  {user?.last_name?.charAt(0)}
                </Avatar>
                <IconButton
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    right: -8,
                    backgroundColor: '#3b82f6',
                    color: '#fff',
                    '&:hover': {
                      backgroundColor: '#2563eb',
                    },
                  }}
                >
                  <Camera fontSize="small" />
                </IconButton>
              </Box>

              <Typography variant="h6" fontWeight="bold" mt={2}>
                {user?.first_name} {user?.last_name}
              </Typography>
              <Chip
                label={user?.role?.replace('_', ' ')}
                color={getRoleBadgeColor(user?.role)}
                size="small"
                sx={{ mt: 1 }}
              />

              <Divider sx={{ my: 2 }} />

              <Box display="flex" flexDirection="column" gap={1.5} textAlign="left">
                <Box display="flex" alignItems="center" gap={1}>
                  <Email fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {user?.email}
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <Phone fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    {user?.phone || 'Not provided'}
                  </Typography>
                </Box>
                <Box display="flex" alignItems="center" gap={1}>
                  <BadgeIcon fontSize="small" color="action" />
                  <Typography variant="body2" color="text.secondary">
                    ID: #{user?.id}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Profile Details */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
              <Typography variant="h6" fontWeight="bold">
                Profile Information
              </Typography>
              {editing ? (
                <Box display="flex" gap={1}>
                  <Button 
                    variant="outlined" 
                    startIcon={<Cancel />} 
                    onClick={handleCancel}
                    color="error"
                  >
                    Cancel
                  </Button>
                  <Button 
                    variant="contained" 
                    startIcon={<Save />} 
                    onClick={handleSave}
                  >
                    Save Changes
                  </Button>
                </Box>
              ) : (
                <Button 
                  variant="outlined" 
                  startIcon={<Edit />} 
                  onClick={() => setEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </Box>

            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="First Name"
                  value={formData.first_name}
                  onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <Person sx={{ mr: 1, color: 'action.active' }} />,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Last Name"
                  value={formData.last_name}
                  onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <Person sx={{ mr: 1, color: 'action.active' }} />,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <Email sx={{ mr: 1, color: 'action.active' }} />,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  disabled={!editing}
                  InputProps={{
                    startAdornment: <Phone sx={{ mr: 1, color: 'action.active' }} />,
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Change Password
                </Typography>
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Current Password"
                  type="password"
                  disabled={!editing}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="New Password"
                  type="password"
                  disabled={!editing}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Confirm New Password"
                  type="password"
                  disabled={!editing}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;