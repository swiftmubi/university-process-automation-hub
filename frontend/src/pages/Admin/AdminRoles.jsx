import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  AdminPanelSettings,
  School,
  Person,
  Work,
  CheckCircle,
} from '@mui/icons-material';

const AdminRoles = () => {
  const roles = [
    {
      name: 'Super Admin',
      color: '#ef4444',
      icon: <AdminPanelSettings sx={{ fontSize: 40 }} />,
      permissions: [
        'Full system access',
        'Manage all users',
        'System configuration',
        'Manage roles and permissions',
        'View all reports',
      ],
    },
    {
      name: 'Admin',
      color: '#f59e0b',
      icon: <AdminPanelSettings sx={{ fontSize: 40 }} />,
      permissions: [
        'Manage students and courses',
        'Manage attendance',
        'Handle complaints',
        'Create automation rules',
        'View reports',
      ],
    },
    {
      name: 'Teacher',
      color: '#3b82f6',
      icon: <School sx={{ fontSize: 40 }} />,
      permissions: [
        'View assigned courses',
        'Mark attendance',
        'View student details',
        'Manage course content',
        'Create assignments',
      ],
    },
    {
      name: 'Student',
      color: '#10b981',
      icon: <Person sx={{ fontSize: 40 }} />,
      permissions: [
        'View enrolled courses',
        'View attendance',
        'File complaints',
        'View notifications',
        'Access course materials',
      ],
    },
    {
      name: 'Staff',
      color: '#6b7280',
      icon: <Work sx={{ fontSize: 40 }} />,
      permissions: [
        'Limited system access',
        'View assigned tasks',
        'Handle specific modules',
        'View relevant reports',
      ],
    },
  ];

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" mb={1}>
        Roles & Permissions
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Overview of system roles and their permissions
      </Typography>

      <Grid container spacing={3}>
        {roles.map((role, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Box sx={{ color: role.color }}>{role.icon}</Box>
                  <Box>
                    <Typography variant="h6" fontWeight="bold">
                      {role.name}
                    </Typography>
                    <Chip
                      label={`${role.permissions.length} Permissions`}
                      size="small"
                      sx={{ bgcolor: `${role.color}22`, color: role.color }}
                    />
                  </Box>
                </Box>

                <List dense>
                  {role.permissions.map((permission, idx) => (
                    <ListItem key={idx} disablePadding>
                      <ListItemIcon sx={{ minWidth: 32 }}>
                        <CheckCircle fontSize="small" sx={{ color: role.color }} />
                      </ListItemIcon>
                      <ListItemText
                        primary={permission}
                        primaryTypographyProps={{ variant: 'body2' }}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AdminRoles;