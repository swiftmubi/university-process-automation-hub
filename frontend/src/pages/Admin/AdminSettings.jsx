import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Card,
  CardContent,
  Tab,
  Tabs,
} from '@mui/material';
import {
  Save,
  Settings,
  Notifications,
  Security,
  Palette,
} from '@mui/icons-material';
import { toast } from 'react-toastify';

const AdminSettings = () => {
  const [tabValue, setTabValue] = useState(0);
  const [settings, setSettings] = useState({
    siteName: 'University Automation Hub',
    siteUrl: 'https://uah.edu',
    adminEmail: 'admin@uah.edu',
    supportEmail: 'support@uah.edu',
    enableEmailNotifications: true,
    enableSmsNotifications: false,
    enablePushNotifications: true,
    maintenanceMode: false,
    allowRegistration: true,
    requireEmailVerification: true,
  });

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" fontWeight="bold">
            System Settings
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Configure system-wide settings and preferences
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Save />} onClick={handleSave}>
          Save Changes
        </Button>
      </Box>

      <Paper>
        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)}>
          <Tab icon={<Settings />} label="General" />
          <Tab icon={<Notifications />} label="Notifications" />
          <Tab icon={<Security />} label="Security" />
          <Tab icon={<Palette />} label="Appearance" />
        </Tabs>

        <Box p={3}>
          {/* General Settings */}
          {tabValue === 0 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  General Settings
                </Typography>
                <Divider sx={{ mb: 3 }} />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Site Name"
                  value={settings.siteName}
                  onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Site URL"
                  value={settings.siteUrl}
                  onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Admin Email"
                  type="email"
                  value={settings.adminEmail}
                  onChange={(e) => setSettings({ ...settings, adminEmail: e.target.value })}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Support Email"
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
                />
              </Grid>
              <Grid item xs={12}>
                <Card variant="outlined">
                  <CardContent>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.maintenanceMode}
                          onChange={(e) =>
                            setSettings({ ...settings, maintenanceMode: e.target.checked })
                          }
                          color="warning"
                        />
                      }
                      label="Maintenance Mode"
                    />
                    <Typography variant="caption" color="text.secondary" display="block">
                      Enable this to put the site in maintenance mode
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Notification Settings */}
          {tabValue === 1 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Notification Settings
                </Typography>
                <Divider sx={{ mb: 3 }} />
              </Grid>
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ mb: 2 }}>
                  <CardContent>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.enableEmailNotifications}
                          onChange={(e) =>
                            setSettings({ ...settings, enableEmailNotifications: e.target.checked })
                          }
                          color="success"
                        />
                      }
                      label="Enable Email Notifications"
                    />
                  </CardContent>
                </Card>

                <Card variant="outlined" sx={{ mb: 2 }}>
                  <CardContent>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.enableSmsNotifications}
                          onChange={(e) =>
                            setSettings({ ...settings, enableSmsNotifications: e.target.checked })
                          }
                          color="success"
                        />
                      }
                      label="Enable SMS Notifications"
                    />
                  </CardContent>
                </Card>

                <Card variant="outlined">
                  <CardContent>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.enablePushNotifications}
                          onChange={(e) =>
                            setSettings({ ...settings, enablePushNotifications: e.target.checked })
                          }
                          color="success"
                        />
                      }
                      label="Enable Push Notifications"
                    />
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Security Settings */}
          {tabValue === 2 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Security Settings
                </Typography>
                <Divider sx={{ mb: 3 }} />
              </Grid>
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ mb: 2 }}>
                  <CardContent>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.allowRegistration}
                          onChange={(e) =>
                            setSettings({ ...settings, allowRegistration: e.target.checked })
                          }
                          color="success"
                        />
                      }
                      label="Allow New User Registration"
                    />
                  </CardContent>
                </Card>

                <Card variant="outlined">
                  <CardContent>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.requireEmailVerification}
                          onChange={(e) =>
                            setSettings({ ...settings, requireEmailVerification: e.target.checked })
                          }
                          color="success"
                        />
                      }
                      label="Require Email Verification"
                    />
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Appearance Settings */}
          {tabValue === 3 && (
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Appearance Settings
                </Typography>
                <Divider sx={{ mb: 3 }} />
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">
                  Theme customization coming soon...
                </Typography>
              </Grid>
            </Grid>
          )}
        </Box>
      </Paper>
    </Box>
  );
};

export default AdminSettings;