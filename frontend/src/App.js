// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider, createTheme } from '@mui/material';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/Layout/Layout';

// // Pages
// import Login from './pages/Login';
// import Dashboard from './pages/Dashboard';
// import Students from './pages/Students';
// import Courses from './pages/Courses';
// import Departments from './pages/Departments';
// import Attendance from './pages/Attendance';
// import Complaints from './pages/Complaints';
// import AutomationRules from './pages/AutomationRules';
// import NotificationLogs from './pages/NotificationLogs';
// import UserManagement from './pages/UserManagement';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#3b82f6',
//     },
//     secondary: {
//       main: '#8b5cf6',
//     },
//     success: {
//       main: '#10b981',
//     },
//     error: {
//       main: '#ef4444',
//     },
//     warning: {
//       main: '#f59e0b',
//     },
//     info: {
//       main: '#06b6d4',
//     },
//   },
//   typography: {
//     fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
//   },
//   shape: {
//     borderRadius: 8,
//   },
// });

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <AuthProvider>
//         <BrowserRouter>
//           <Routes>
//             <Route path="/login" element={<Login />} />

//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <Layout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Navigate to="/dashboard" replace />} />
//               <Route path="dashboard" element={<Dashboard />} />

//               <Route
//                 path="students"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
//                     <Students />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="courses"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
//                     <Courses />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="departments"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <Departments />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route
//                 path="attendance"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
//                     <Attendance />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route path="complaints" element={<Complaints />} />

//               <Route
//                 path="automation"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <AutomationRules />
//                   </ProtectedRoute>
//                 }
//               />

//               <Route path="notifications" element={<NotificationLogs />} />

//               <Route
//                 path="users"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <UserManagement />
//                   </ProtectedRoute>
//                 }
//               />
//             </Route>

//             <Route path="*" element={<Navigate to="/dashboard" replace />} />
//           </Routes>
//         </BrowserRouter>

//         <ToastContainer
//           position="top-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop
//           closeOnClick
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//         />
//       </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;





// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider, createTheme } from '@mui/material';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/Layout/Layout';
// import AdminLayout from './components/Admin/AdminLayout';

// // Public Pages
// import Login from './pages/Login';
// import AdminLogin from './pages/Admin/AdminLogin';

// // User Pages
// import Dashboard from './pages/Dashboard';
// import Students from './pages/Students';
// import Courses from './pages/Courses';
// import Departments from './pages/Departments';
// import Attendance from './pages/Attendance';
// import Complaints from './pages/Complaints';
// import AutomationRules from './pages/AutomationRules';
// import NotificationLogs from './pages/NotificationLogs';
// import UserManagement from './pages/UserManagement';

// // Admin Pages
// import AdminDashboard from './pages/Admin/AdminDashboard';
// import AdminUsers from './pages/Admin/AdminUsers';
// import AdminStudents from './pages/Admin/AdminStudents';
// import AdminCourses from './pages/Admin/AdminCourses';
// import AdminDepartments from './pages/Admin/AdminDepartments';
// import AdminEnrollments from './pages/Admin/AdminEnrollments';
// import AdminAttendance from './pages/Admin/AdminAttendance';
// import AdminComplaints from './pages/Admin/AdminComplaints';
// import AdminAutomationRules from './pages/Admin/AdminAutomationRules';
// import AdminAutomationLogs from './pages/Admin/AdminAutomationLogs';
// import AdminNotifications from './pages/Admin/AdminNotifications';
// import AdminSettings from './pages/Admin/AdminSettings';
// import AdminProfile from './pages/Admin/AdminProfile';
// import AdminRoles from './pages/Admin/AdminRoles';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#3b82f6',
//       dark: '#2563eb',
//       light: '#60a5fa',
//     },
//     secondary: {
//       main: '#8b5cf6',
//       dark: '#7c3aed',
//       light: '#a78bfa',
//     },
//     success: {
//       main: '#10b981',
//     },
//     error: {
//       main: '#ef4444',
//     },
//     warning: {
//       main: '#f59e0b',
//     },
//     info: {
//       main: '#06b6d4',
//     },
//     background: {
//       default: '#f8fafc',
//       paper: '#ffffff',
//     },
//   },
//   typography: {
//     fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
//     h1: { fontWeight: 700 },
//     h2: { fontWeight: 700 },
//     h3: { fontWeight: 700 },
//     h4: { fontWeight: 700 },
//     h5: { fontWeight: 600 },
//     h6: { fontWeight: 600 },
//   },
//   shape: {
//     borderRadius: 8,
//   },
//   components: {
//     MuiButton: {
//       styleOverrides: {
//         root: {
//           textTransform: 'none',
//           fontWeight: 600,
//         },
//       },
//     },
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.24)',
//         },
//       },
//     },
//   },
// });

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <AuthProvider>
//         <BrowserRouter>
//           <Routes>
//             {/* Public Routes */}
//             <Route path="/login" element={<Login />} />
//             <Route path="/admin/login" element={<AdminLogin />} />

//             {/* Admin Routes */}
//             <Route
//               path="/admin"
//               element={
//                 <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
//                   <AdminLayout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Navigate to="/admin/dashboard" replace />} />
//               <Route path="dashboard" element={<AdminDashboard />} />

//               {/* User Management */}
//               <Route
//                 path="users"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <AdminUsers />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="roles"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <AdminRoles />
//                   </ProtectedRoute>
//                 }
//               />

//               {/* Academic Management */}
//               <Route path="students" element={<AdminStudents />} />
//               <Route path="courses" element={<AdminCourses />} />
//               <Route
//                 path="departments"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <AdminDepartments />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route path="enrollments" element={<AdminEnrollments />} />

//               {/* Other Management */}
//               <Route path="attendance" element={<AdminAttendance />} />
//               <Route path="complaints" element={<AdminComplaints />} />

//               {/* Automation */}
//               <Route
//                 path="automation/rules"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <AdminAutomationRules />
//                   </ProtectedRoute>
//                 }
//               />
//               <Route
//                 path="automation/logs"
//                 element={
//                   <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN']}>
//                     <AdminAutomationLogs />
//                   </ProtectedRoute>
//                 }
//               />

//               {/* Settings & Profile */}
//               <Route path="notifications" element={<AdminNotifications />} />
//               <Route path="settings" element={<AdminSettings />} />
//               <Route path="profile" element={<AdminProfile />} />
//             </Route>

//             {/* User Routes (Original) */}
//             <Route
//               path="/"
//               element={
//                 <ProtectedRoute>
//                   <Layout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Navigate to="/dashboard" replace />} />
//               <Route path="dashboard" element={<Dashboard />} />
//               <Route path="students" element={<Students />} />
//               <Route path="courses" element={<Courses />} />
//               <Route path="departments" element={<Departments />} />
//               <Route path="attendance" element={<Attendance />} />
//               <Route path="complaints" element={<Complaints />} />
//               <Route path="automation" element={<AutomationRules />} />
//               <Route path="notifications" element={<NotificationLogs />} />
//               <Route path="users" element={<UserManagement />} />
//             </Route>

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/admin/login" replace />} />
//           </Routes>
//         </BrowserRouter>

//         <ToastContainer
//           position="top-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop
//           closeOnClick
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//           theme="colored"
//         />
//       </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;



// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider, createTheme } from '@mui/material';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/Layout/Layout';
// import AdminLayout from './components/Admin/AdminLayout';

// // Pages
// import UniversalLogin from './pages/UniversalLogin';
// import Dashboard from './pages/Dashboard';
// // ... other imports

// // Admin Pages
// import AdminDashboard from './pages/Admin/AdminDashboard';
// // ... other admin imports

// const theme = createTheme({
//   palette: {
//     primary: { main: '#3b82f6' },
//     secondary: { main: '#8b5cf6' },
//     success: { main: '#10b981' },
//     error: { main: '#ef4444' },
//     warning: { main: '#f59e0b' },
//   },
//   typography: {
//     fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
//   },
// });

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <AuthProvider>
//         <BrowserRouter>
//           <Routes>
//             {/* Universal Login */}
//             <Route path="/login" element={<UniversalLogin />} />
//             <Route path="/" element={<Navigate to="/login" replace />} />

//             {/* Admin Routes */}
//             <Route
//               path="/admin"
//               element={
//                 <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
//                   <AdminLayout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Navigate to="/admin/dashboard" replace />} />
//               <Route path="dashboard" element={<AdminDashboard />} />
//               {/* ... other admin routes */}
//             </Route>

//             {/* User Routes */}
//             <Route
//               path="/user"
//               element={
//                 <ProtectedRoute>
//                   <Layout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Navigate to="/user/dashboard" replace />} />
//               <Route path="dashboard" element={<Dashboard />} />
//               {/* ... other user routes */}
//             </Route>

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/login" replace />} />
//           </Routes>
//         </BrowserRouter>

//         <ToastContainer
//           position="top-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop
//           closeOnClick
//           pauseOnHover
//           theme="colored"
//         />
//       </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;





// import React from 'react';
// import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// import { ThemeProvider, createTheme } from '@mui/material';
// import { ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';

// import { AuthProvider } from './context/AuthContext';
// import ProtectedRoute from './components/common/ProtectedRoute';
// import Layout from './components/Layout/Layout';
// import AdminLayout from './components/Admin/AdminLayout';

// // Pages
// import UniversalLogin from './pages/UniversalLogin';
// import Dashboard from './pages/Dashboard';
// import Students from './pages/Students';
// import Courses from './pages/Courses';
// import Departments from './pages/Departments';
// import Attendance from './pages/Attendance';
// import Complaints from './pages/Complaints';
// import AutomationRules from './pages/AutomationRules';
// import NotificationLogs from './pages/NotificationLogs';
// import UserManagement from './pages/UserManagement';

// // Admin Pages
// import AdminDashboard from './pages/Admin/AdminDashboard';
// import AdminUsers from './pages/Admin/AdminUsers';
// import AdminStudents from './pages/Admin/AdminStudents';
// import AdminCourses from './pages/Admin/AdminCourses';
// import AdminDepartments from './pages/Admin/AdminDepartments';
// import AdminEnrollments from './pages/Admin/AdminEnrollments';
// import AdminAttendance from './pages/Admin/AdminAttendance';
// import AdminComplaints from './pages/Admin/AdminComplaints';
// import AdminAutomationRules from './pages/Admin/AdminAutomationRules';
// import AdminAutomationLogs from './pages/Admin/AdminAutomationLogs';
// import AdminNotifications from './pages/Admin/AdminNotifications';
// import AdminSettings from './pages/Admin/AdminSettings';
// import AdminProfile from './pages/Admin/AdminProfile';
// import AdminRoles from './pages/Admin/AdminRoles';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#3b82f6',
//       dark: '#2563eb',
//       light: '#60a5fa',
//     },
//     secondary: {
//       main: '#8b5cf6',
//       dark: '#7c3aed',
//       light: '#a78bfa',
//     },
//     success: {
//       main: '#10b981',
//     },
//     error: {
//       main: '#ef4444',
//     },
//     warning: {
//       main: '#f59e0b',
//     },
//     info: {
//       main: '#06b6d4',
//     },
//   },
//   typography: {
//     fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
//   },
//   shape: {
//     borderRadius: 8,
//   },
// });

// function App() {
//   return (
//     <ThemeProvider theme={theme}>
//       <AuthProvider>
//         <BrowserRouter>
//           <Routes>
//             {/* Universal Login - Main Entry Point */}
//             <Route path="/login" element={<UniversalLogin />} />
//             <Route path="/" element={<Navigate to="/login" replace />} />

//             {/* Admin Routes */}
//             <Route
//               path="/admin"
//               element={
//                 <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
//                   <AdminLayout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Navigate to="/admin/dashboard" replace />} />
//               <Route path="dashboard" element={<AdminDashboard />} />
//               <Route path="users" element={<AdminUsers />} />
//               <Route path="roles" element={<AdminRoles />} />
//               <Route path="students" element={<AdminStudents />} />
//               <Route path="courses" element={<AdminCourses />} />
//               <Route path="departments" element={<AdminDepartments />} />
//               <Route path="enrollments" element={<AdminEnrollments />} />
//               <Route path="attendance" element={<AdminAttendance />} />
//               <Route path="complaints" element={<AdminComplaints />} />
//               <Route path="automation/rules" element={<AdminAutomationRules />} />
//               <Route path="automation/logs" element={<AdminAutomationLogs />} />
//               <Route path="notifications" element={<AdminNotifications />} />
//               <Route path="settings" element={<AdminSettings />} />
//               <Route path="profile" element={<AdminProfile />} />
//             </Route>

//             {/* Student/Staff Routes */}
//             <Route
//               path="/dashboard"
//               element={
//                 <ProtectedRoute>
//                   <Layout />
//                 </ProtectedRoute>
//               }
//             >
//               <Route index element={<Dashboard />} />
//               <Route path="students" element={<Students />} />
//               <Route path="courses" element={<Courses />} />
//               <Route path="departments" element={<Departments />} />
//               <Route path="attendance" element={<Attendance />} />
//               <Route path="complaints" element={<Complaints />} />
//               <Route path="automation" element={<AutomationRules />} />
//               <Route path="notifications" element={<NotificationLogs />} />
//               <Route path="users" element={<UserManagement />} />
//             </Route>

//             {/* Fallback */}
//             <Route path="*" element={<Navigate to="/login" replace />} />
//           </Routes>
//         </BrowserRouter>

//         <ToastContainer
//           position="top-right"
//           autoClose={3000}
//           hideProgressBar={false}
//           newestOnTop
//           closeOnClick
//           pauseOnHover
//           theme="colored"
//         />
//       </AuthProvider>
//     </ThemeProvider>
//   );
// }

// export default App;





import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Layout from './components/Layout/Layout';
import AdminLayout from './components/Admin/AdminLayout';

// Pages
import UniversalLogin from './pages/UniversalLogin';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Courses from './pages/Courses';
import Departments from './pages/Departments';
import Attendance from './pages/Attendance';
import Complaints from './pages/Complaints';
import AutomationRules from './pages/AutomationRules';
import NotificationLogs from './pages/NotificationLogs';
import UserManagement from './pages/UserManagement';
import Profile from './pages/Profile'; 
import Settings from './pages/Settings'; 

// Admin Pages
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminUsers from './pages/Admin/AdminUsers';
import AdminStudents from './pages/Admin/AdminStudents';
import AdminCourses from './pages/Admin/AdminCourses';
import AdminDepartments from './pages/Admin/AdminDepartments';
import AdminEnrollments from './pages/Admin/AdminEnrollments';
import AdminAttendance from './pages/Admin/AdminAttendance';
import AdminComplaints from './pages/Admin/AdminComplaints';
import AdminAutomationRules from './pages/Admin/AdminAutomationRules';
import AdminAutomationLogs from './pages/Admin/AdminAutomationLogs';
import AdminNotifications from './pages/Admin/AdminNotifications';
import AdminSettings from './pages/Admin/AdminSettings';
import AdminProfile from './pages/Admin/AdminProfile';
import AdminRoles from './pages/Admin/AdminRoles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#3b82f6',
      dark: '#2563eb',
      light: '#60a5fa',
    },
    secondary: {
      main: '#8b5cf6',
      dark: '#7c3aed',
      light: '#a78bfa',
    },
    success: {
      main: '#10b981',
    },
    error: {
      main: '#ef4444',
    },
    warning: {
      main: '#f59e0b',
    },
    info: {
      main: '#06b6d4',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<UniversalLogin />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Navigate to="/login" replace />} />

            {/* Admin Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute roles={['ADMIN', 'SUPER_ADMIN', 'TEACHER']}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="roles" element={<AdminRoles />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="courses" element={<AdminCourses />} />
              <Route path="departments" element={<AdminDepartments />} />
              <Route path="enrollments" element={<AdminEnrollments />} />
              <Route path="attendance" element={<AdminAttendance />} />
              <Route path="complaints" element={<AdminComplaints />} />
              <Route path="automation/rules" element={<AdminAutomationRules />} />
              <Route path="automation/logs" element={<AdminAutomationLogs />} />
              <Route path="notifications" element={<AdminNotifications />} />
              <Route path="settings" element={<AdminSettings />} />
              <Route path="profile" element={<AdminProfile />} />
            </Route>

            {/* ✅ FIXED: Student/Staff Routes - Changed from /dashboard to / */}
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              {/* ✅ Changed: Dashboard is now at /dashboard */}
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="courses" element={<Courses />} />
              <Route path="departments" element={<Departments />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="complaints" element={<Complaints />} />
              <Route path="automation" element={<AutomationRules />} />
              <Route path="notifications" element={<NotificationLogs />} />
              <Route path="users" element={<UserManagement />} />
              <Route path="profile" element={<Profile />} /> 
              <Route path="settings" element={<Settings />} /> 
            </Route>

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </BrowserRouter>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;