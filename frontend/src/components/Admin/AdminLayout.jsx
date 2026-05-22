import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Menu,
  MenuItem,
  Badge,
  Chip,
  Collapse,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  People,
  School,
  EventNote,
  Report,
  Psychology,
  Notifications,
  Settings,
  Logout,
  AccountCircle,
  ExpandLess,
  ExpandMore,
  Person,
  Class,
  AccountBalance,
  Assignment,
  NotificationsActive,
  Build,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const drawerWidth = 280;

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [openSubmenu, setOpenSubmenu] = useState({});

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const toggleSubmenu = (menu) => {
    setOpenSubmenu((prev) => ({
      ...prev,
      [menu]: !prev[menu],
    }));
  };

  const menuItems = [
    {
      title: 'Dashboard',
      icon: <Dashboard />,
      path: '/admin/dashboard',
      roles: ['ADMIN', 'SUPER_ADMIN'],
    },
    {
      title: 'User Management',
      icon: <People />,
      roles: ['ADMIN', 'SUPER_ADMIN'],
      submenu: [
        { title: 'All Users', icon: <Person />, path: '/admin/users' },
        { title: 'Roles & Permissions', icon: <Settings />, path: '/admin/roles' },
      ],
    },
    {
      title: 'Academic',
      icon: <School />,
      roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER'],
      submenu: [
        { title: 'Students', icon: <Person />, path: '/admin/students' },
        { title: 'Courses', icon: <Class />, path: '/admin/courses' },
        { title: 'Departments', icon: <AccountBalance />, path: '/admin/departments' },
        { title: 'Enrollments', icon: <Assignment />, path: '/admin/enrollments' },
      ],
    },
    {
      title: 'Attendance',
      icon: <EventNote />,
      path: '/admin/attendance',
      roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER'],
    },
    {
      title: 'Complaints',
      icon: <Report />,
      path: '/admin/complaints',
      roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER'],
    },
    {
      title: 'Automation',
      icon: <Psychology />,
      roles: ['ADMIN', 'SUPER_ADMIN'],
      submenu: [
        { title: 'Rules', icon: <Build />, path: '/admin/automation/rules' },
        { title: 'Execution Logs', icon: <Assignment />, path: '/admin/automation/logs' },
      ],
    },
    {
      title: 'Notifications',
      icon: <Notifications />,
      path: '/admin/notifications',
      roles: ['ADMIN', 'SUPER_ADMIN', 'TEACHER'],
    },
    {
      title: 'Settings',
      icon: <Settings />,
      path: '/admin/settings',
      roles: ['ADMIN', 'SUPER_ADMIN'],
    },
  ];

  const filteredMenuItems = menuItems.filter((item) =>
    item.roles.includes(user?.role)
  );

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar sx={{ backgroundColor: '#1e293b', color: '#fff', py: 2 }}>
        <School sx={{ mr: 1, fontSize: 28 }} />
        <Typography variant="h6" fontWeight="bold">
          Admin Panel
        </Typography>
      </Toolbar>
      <Divider />
      
      <Box sx={{ overflow: 'auto', flex: 1, backgroundColor: '#0f172a' }}>
        <List sx={{ px: 1, py: 2 }}>
          {filteredMenuItems.map((item, index) => (
            <React.Fragment key={index}>
              {item.submenu ? (
                <>
                  <ListItem disablePadding sx={{ mb: 0.5 }}>
                    <ListItemButton
                      onClick={() => toggleSubmenu(item.title)}
                      sx={{
                        borderRadius: 2,
                        color: '#cbd5e1',
                        '&:hover': {
                          backgroundColor: '#1e293b',
                        },
                      }}
                    >
                      <ListItemIcon sx={{ color: '#cbd5e1', minWidth: 40 }}>
                        {item.icon}
                      </ListItemIcon>
                      <ListItemText 
                        primary={item.title}
                        primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                      />
                      {openSubmenu[item.title] ? <ExpandLess /> : <ExpandMore />}
                    </ListItemButton>
                  </ListItem>
                  <Collapse in={openSubmenu[item.title]} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      {item.submenu.map((subItem, subIndex) => (
                        <ListItem key={subIndex} disablePadding sx={{ mb: 0.5 }}>
                          <ListItemButton
                            onClick={() => navigate(subItem.path)}
                            selected={location.pathname === subItem.path}
                            sx={{
                              pl: 4,
                              borderRadius: 2,
                              color: '#cbd5e1',
                              '&.Mui-selected': {
                                backgroundColor: '#3b82f6',
                                color: '#fff',
                                '&:hover': {
                                  backgroundColor: '#2563eb',
                                },
                              },
                              '&:hover': {
                                backgroundColor: '#1e293b',
                              },
                            }}
                          >
                            <ListItemIcon sx={{ color: 'inherit', minWidth: 35 }}>
                              {subItem.icon}
                            </ListItemIcon>
                            <ListItemText 
                              primary={subItem.title}
                              primaryTypographyProps={{ fontSize: 13 }}
                            />
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </>
              ) : (
                <ListItem disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    onClick={() => navigate(item.path)}
                    selected={location.pathname === item.path}
                    sx={{
                      borderRadius: 2,
                      color: '#cbd5e1',
                      '&.Mui-selected': {
                        backgroundColor: '#3b82f6',
                        color: '#fff',
                        '&:hover': {
                          backgroundColor: '#2563eb',
                        },
                      },
                      '&:hover': {
                        backgroundColor: '#1e293b',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ color: 'inherit', minWidth: 40 }}>
                      {item.icon}
                    </ListItemIcon>
                    <ListItemText 
                      primary={item.title}
                      primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                    />
                  </ListItemButton>
                </ListItem>
              )}
            </React.Fragment>
          ))}
        </List>
      </Box>

      <Divider />
      <Box sx={{ p: 2, backgroundColor: '#1e293b' }}>
        <Box display="flex" alignItems="center" gap={1.5}>
          <Avatar sx={{ bgcolor: '#3b82f6', width: 40, height: 40 }}>
            {user?.first_name?.charAt(0)}
          </Avatar>
          <Box flex={1}>
            <Typography variant="body2" fontWeight="bold" color="#fff">
              {user?.first_name} {user?.last_name}
            </Typography>
            <Chip
              label={user?.role}
              size="small"
              sx={{
                height: 20,
                fontSize: 10,
                backgroundColor: '#3b82f6',
                color: '#fff',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          backgroundColor: '#fff',
          color: '#1e293b',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
            University Automation Hub
          </Typography>

          <Box display="flex" alignItems="center" gap={2}>
            <IconButton color="inherit">
              <Badge badgeContent={4} color="error">
                <NotificationsActive />
              </Badge>
            </IconButton>

            <IconButton onClick={handleProfileMenuOpen} color="inherit">
              <AccountCircle />
            </IconButton>
          </Box>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileMenuClose}
          >
            <MenuItem onClick={() => { navigate('/admin/profile'); handleProfileMenuClose(); }}>
              <AccountCircle sx={{ mr: 1 }} fontSize="small" />
              My Profile
            </MenuItem>
            <MenuItem onClick={() => { navigate('/admin/settings'); handleProfileMenuClose(); }}>
              <Settings sx={{ mr: 1 }} fontSize="small" />
              Settings
            </MenuItem>
            <Divider />
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 1 }} fontSize="small" />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: '#0f172a',
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundColor: '#0f172a',
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          backgroundColor: '#f8fafc',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default AdminLayout;