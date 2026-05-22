

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
  Avatar,
  Chip,
} from '@mui/material';
import {
  Dashboard,
  People,
  Book,
  EventNote,
  Report,
  Settings,
  Notifications,
  Psychology,
  School,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 260;

const menuItems = [
  { 
    text: 'Dashboard', 
    icon: <Dashboard />, 
    path: '/dashboard',
    roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER', 'STUDENT', 'STAFF'] 
  },
  { 
    text: 'Students', 
    icon: <People />, 
    path: '/students',
    roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER'] 
  },
  { 
    text: 'Courses', 
    icon: <Book />, 
    path: '/courses',
    roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER', 'STUDENT'] 
  },
  { 
    text: 'Departments', 
    icon: <School />, 
    path: '/departments',
    roles: ['ADMIN', 'SUPER_ADMIN'] 
  },
  { 
    text: 'Attendance', 
    icon: <EventNote />, 
    path: '/attendance',
    roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER', 'STUDENT'] 
  },
  { 
    text: 'Complaints', 
    icon: <Report />, 
    path: '/complaints',
    roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER', 'STUDENT', 'STAFF'] 
  },
  { 
    text: 'Automation Rules', 
    icon: <Psychology />, 
    path: '/automation',
    roles: ['ADMIN', 'SUPER_ADMIN'] 
  },
  { 
    text: 'Notifications', 
    icon: <Notifications />, 
    path: '/notifications',
    roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER', 'STUDENT', 'STAFF'] 
  },
  { 
    text: 'User Management', 
    icon: <Settings />, 
    path: '/users',
    roles: ['ADMIN', 'SUPER_ADMIN'] 
  },
];

const Sidebar = ({ mobileOpen, handleDrawerToggle }) => {
  const location = useLocation();
  const { user } = useAuth();

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  const getRoleBadgeColor = (role) => {
    const colors = {
      SUPER_ADMIN: '#ef4444',
      ADMIN: '#f59e0b',
      TEACHER: '#3b82f6',
      STUDENT: '#10b981',
      STAFF: '#6b7280',
    };
    return colors[role] || '#6b7280';
  };

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <Toolbar 
        sx={{ 
          backgroundColor: '#0f172a',
          border: 'none',
        }}
      >
        <School sx={{ mr: 1, fontSize: 28 }} />
        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold' }}>
          UAH Portal
        </Typography>
      </Toolbar>

      {/* Menu Items - Scrollable */}
      <Box sx={{ overflow: 'auto', flexGrow: 1, py: 2 }}>
        <List sx={{ px: 1 }}>
          {filteredMenuItems.map((item) => (
            <ListItem
              button
              key={item.text}
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              onClick={handleDrawerToggle} // Close drawer on mobile when clicked
              sx={{
                mb: 0.5,
                borderRadius: 2,
                border: 'none',
                '&.Mui-selected': {
                  backgroundColor: '#3b82f6',
                  border: 'none',
                  '&:hover': {
                    backgroundColor: '#2563eb',
                  },
                },
                '&:hover': {
                  backgroundColor: '#334155',
                },
              }}
            >
              <ListItemIcon sx={{ color: '#fff', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text} 
                primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Profile Section at Bottom */}
      <Box 
        sx={{ 
          p: 2, 
          backgroundColor: '#0f172a',
          border: 'none',
          mt: 'auto',
        }}
      >
        <Box display="flex" alignItems="center" gap={1.5}>
          <Avatar
            sx={{
              bgcolor: getRoleBadgeColor(user?.role),
              width: 45,
              height: 45,
              fontSize: 18,
              fontWeight: 'bold',
            }}
          >
            {user?.first_name?.charAt(0)}{user?.last_name?.charAt(0)}
          </Avatar>

          <Box flex={1}>
            <Typography 
              variant="body2" 
              fontWeight="bold" 
              color="#fff"
              sx={{ 
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {user?.first_name} {user?.last_name}
            </Typography>
            <Chip
              label={user?.role?.replace('_', ' ')}
              size="small"
              sx={{
                height: 20,
                fontSize: 11,
                fontWeight: 'bold',
                backgroundColor: getRoleBadgeColor(user?.role),
                color: '#fff',
                mt: 0.5,
                border: 'none',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box component="nav">
      {/* Mobile Drawer - Temporary */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better mobile performance
        }}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#1e293b',
            color: '#fff',
            border: 'none',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer - Permanent */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
            backgroundColor: '#1e293b',
            color: '#fff',
            border: 'none',
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;