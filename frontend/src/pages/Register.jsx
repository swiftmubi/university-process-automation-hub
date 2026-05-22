// import React, { useState } from 'react';
// import { useNavigate, Link as RouterLink } from 'react-router-dom';
// import {
//   Container,
//   Paper,
//   TextField,
//   Button,
//   Typography,
//   Box,
//   Alert,
//   InputAdornment,
//   IconButton,
//   Grid,
//   MenuItem,
//   Link,
//   Stepper,
//   Step,
//   StepLabel,
// } from '@mui/material';
// import {
//   Visibility,
//   VisibilityOff,
//   Email,
//   Lock,
//   Person,
//   Phone,
//   School,
//   ArrowBack,
//   ArrowForward,
// } from '@mui/icons-material';
// import { toast } from 'react-toastify';
// import axiosInstance from '../api/axios';

// const Register = () => {
//   const navigate = useNavigate();
//   const [activeStep, setActiveStep] = useState(0);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showPassword2, setShowPassword2] = useState(false);
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);

//   const [formData, setFormData] = useState({
//     email: '',
//     first_name: '',
//     last_name: '',
//     phone: '',
//     role: 'STUDENT',
//     password: '',
//     password2: '',
//   });

//   const steps = ['Personal Info', 'Account Details', 'Verification'];

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//     setError('');
//   };

//   const validateStep = () => {
//     switch (activeStep) {
//       case 0:
//         if (!formData.first_name || !formData.last_name || !formData.phone) {
//           setError('Please fill all personal information');
//           return false;
//         }
//         if (formData.phone.length < 10) {
//           setError('Please enter a valid phone number');
//           return false;
//         }
//         break;
//       case 1:
//         if (!formData.email) {
//           setError('Email is required');
//           return false;
//         }
//         if (!formData.password || !formData.password2) {
//           setError('Please enter password');
//           return false;
//         }
//         if (formData.password.length < 8) {
//           setError('Password must be at least 8 characters');
//           return false;
//         }
//         if (formData.password !== formData.password2) {
//           setError('Passwords do not match');
//           return false;
//         }
//         break;
//       default:
//         break;
//     }
//     return true;
//   };

//   const handleNext = () => {
//     if (validateStep()) {
//       setActiveStep((prev) => prev + 1);
//     }
//   };

//   const handleBack = () => {
//     setActiveStep((prev) => prev - 1);
//     setError('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setLoading(true);

//     try {
//       const response = await axiosInstance.post('/auth/register/', formData);
//       toast.success('Registration successful! Please login.');
//       navigate('/login');
//     } catch (err) {
//       if (err.response?.data) {
//         const errors = err.response.data;
//         if (errors.email) {
//           setError(errors.email[0]);
//         } else if (errors.password) {
//           setError(errors.password[0]);
//         } else {
//           setError('Registration failed. Please try again.');
//         }
//       } else {
//         setError('Registration failed. Please try again.');
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Box
//       sx={{
//         minHeight: '100vh',
//         display: 'flex',
//         alignItems: 'center',
//         background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//         py: 4,
//       }}
//     >
//       <Container maxWidth="md">
//         <Paper elevation={24} sx={{ p: 4, borderRadius: 3 }}>
//           {/* Header */}
//           <Box textAlign="center" mb={4}>
//             <School sx={{ fontSize: 56, color: '#667eea', mb: 2 }} />
//             <Typography variant="h4" fontWeight="bold" gutterBottom>
//               Create Account
//             </Typography>
//             <Typography variant="body1" color="text.secondary">
//               Join University Automation Hub
//             </Typography>
//           </Box>

//           {/* Stepper */}
//           <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//             {steps.map((label) => (
//               <Step key={label}>
//                 <StepLabel>{label}</StepLabel>
//               </Step>
//             ))}
//           </Stepper>

//           {/* Error Alert */}
//           {error && (
//             <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
//               {error}
//             </Alert>
//           )}

//           {/* Form */}
//           <form onSubmit={handleSubmit}>
//             {/* Step 0: Personal Info */}
//             {activeStep === 0 && (
//               <Grid container spacing={2}>
//                 <Grid item xs={12} sm={6}>
//                   <TextField
//                     fullWidth
//                     label="First Name"
//                     name="first_name"
//                     value={formData.first_name}
//                     onChange={handleChange}
//                     required
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Person color="action" />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12} sm={6}>
//                   <TextField
//                     fullWidth
//                     label="Last Name"
//                     name="last_name"
//                     value={formData.last_name}
//                     onChange={handleChange}
//                     required
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Person color="action" />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     label="Phone Number"
//                     name="phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     placeholder="+92-300-1234567"
//                     required
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Phone color="action" />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     select
//                     label="Register as"
//                     name="role"
//                     value={formData.role}
//                     onChange={handleChange}
//                     required
//                   >
//                     <MenuItem value="STUDENT">Student</MenuItem>
//                     <MenuItem value="TEACHER">Teacher</MenuItem>
//                     <MenuItem value="STAFF">Staff</MenuItem>
//                   </TextField>
//                 </Grid>
//               </Grid>
//             )}

//             {/* Step 1: Account Details */}
//             {activeStep === 1 && (
//               <Grid container spacing={2}>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     label="Email Address"
//                     name="email"
//                     type="email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Email color="action" />
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     label="Password"
//                     name="password"
//                     type={showPassword ? 'text' : 'password'}
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                     helperText="Must be at least 8 characters"
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Lock color="action" />
//                         </InputAdornment>
//                       ),
//                       endAdornment: (
//                         <InputAdornment position="end">
//                           <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
//                             {showPassword ? <VisibilityOff /> : <Visibility />}
//                           </IconButton>
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grid>
//                 <Grid item xs={12}>
//                   <TextField
//                     fullWidth
//                     label="Confirm Password"
//                     name="password2"
//                     type={showPassword2 ? 'text' : 'password'}
//                     value={formData.password2}
//                     onChange={handleChange}
//                     required
//                     InputProps={{
//                       startAdornment: (
//                         <InputAdornment position="start">
//                           <Lock color="action" />
//                         </InputAdornment>
//                       ),
//                       endAdornment: (
//                         <InputAdornment position="end">
//                           <IconButton onClick={() => setShowPassword2(!showPassword2)} edge="end">
//                             {showPassword2 ? <VisibilityOff /> : <Visibility />}
//                           </IconButton>
//                         </InputAdornment>
//                       ),
//                     }}
//                   />
//                 </Grid>
//               </Grid>
//             )}

//             {/* Step 2: Verification */}
//             {activeStep === 2 && (
//               <Box>
//                 <Typography variant="h6" fontWeight="bold" gutterBottom>
//                   Review Your Information
//                 </Typography>
//                 <Paper sx={{ p: 3, backgroundColor: '#f8fafc', mt: 2 }}>
//                   <Grid container spacing={2}>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="caption" color="text.secondary">
//                         Name
//                       </Typography>
//                       <Typography variant="body1" fontWeight="bold">
//                         {formData.first_name} {formData.last_name}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="caption" color="text.secondary">
//                         Phone
//                       </Typography>
//                       <Typography variant="body1" fontWeight="bold">
//                         {formData.phone}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="caption" color="text.secondary">
//                         Email
//                       </Typography>
//                       <Typography variant="body1" fontWeight="bold">
//                         {formData.email}
//                       </Typography>
//                     </Grid>
//                     <Grid item xs={12} sm={6}>
//                       <Typography variant="caption" color="text.secondary">
//                         Role
//                       </Typography>
//                       <Typography variant="body1" fontWeight="bold">
//                         {formData.role}
//                       </Typography>
//                     </Grid>
//                   </Grid>
//                 </Paper>
//               </Box>
//             )}

//             {/* Navigation Buttons */}
//             <Box display="flex" justifyContent="space-between" mt={4}>
//               <Button
//                 disabled={activeStep === 0}
//                 onClick={handleBack}
//                 startIcon={<ArrowBack />}
//               >
//                 Back
//               </Button>

//               {activeStep === steps.length - 1 ? (
//                 <Button
//                   type="submit"
//                   variant="contained"
//                   disabled={loading}
//                   endIcon={loading ? null : <ArrowForward />}
//                   sx={{
//                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                   }}
//                 >
//                   {loading ? 'Creating Account...' : 'Create Account'}
//                 </Button>
//               ) : (
//                 <Button
//                   variant="contained"
//                   onClick={handleNext}
//                   endIcon={<ArrowForward />}
//                   sx={{
//                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//                   }}
//                 >
//                   Next
//                 </Button>
//               )}
//             </Box>
//           </form>

//           {/* Login Link */}
//           <Box mt={3} textAlign="center">
//             <Typography variant="body2" color="text.secondary">
//               Already have an account?{' '}
//               <Link component={RouterLink} to="/login" underline="hover" fontWeight="bold">
//                 Sign In
//               </Link>
//             </Typography>
//           </Box>
//         </Paper>
//       </Container>
//     </Box>
//   );
// };

// export default Register;










import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Grid,
  MenuItem,
  Link,
  Stepper,
  Step,
  StepLabel,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  Person,
  Phone,
  School,
  ArrowBack,
  ArrowForward,
} from '@mui/icons-material';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const { register: authRegister } = useAuth(); // Use the register function from context
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    last_name: '',
    phone: '',
    role: 'STUDENT',
    password: '',
    password2: '',
  });

  const steps = ['Personal Info', 'Account Details', 'Verification'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const validateStep = () => {
    switch (activeStep) {
      case 0:
        if (!formData.first_name || !formData.last_name || !formData.phone) {
          setError('Please fill all personal information');
          return false;
        }
        if (formData.phone.length < 10) {
          setError('Please enter a valid phone number');
          return false;
        }
        break;
      case 1:
        if (!formData.email) {
          setError('Email is required');
          return false;
        }
        if (!formData.password || !formData.password2) {
          setError('Please enter password');
          return false;
        }
        if (formData.password.length < 8) {
          setError('Password must be at least 8 characters');
          return false;
        }
        if (formData.password !== formData.password2) {
          setError('Passwords do not match');
          return false;
        }
        break;
      default:
        break;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setActiveStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // ✅ Use the register function from AuthContext
      await authRegister(formData);
      
      // Registration successful - already logged in
      toast.success('Registration successful!');
      
      // Redirect based on role
      if (['ADMIN', 'SUPER_ADMIN', 'TEACHER'].includes(formData.role)) {
        navigate('/admin/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      // Error handled in AuthContext
      console.log('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Paper elevation={24} sx={{ p: 4, borderRadius: 3 }}>
          {/* Header */}
          <Box textAlign="center" mb={4}>
            <School sx={{ fontSize: 56, color: '#667eea', mb: 2 }} />
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Create Account
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Join University Automation Hub
            </Typography>
          </Box>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Step 0: Personal Info */}
            {activeStep === 0 && (
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="First Name"
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Person color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92-300-1234567"
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Phone color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    select
                    label="Register as"
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                  >
                    <MenuItem value="STUDENT">Student</MenuItem>
                    <MenuItem value="TEACHER">Teacher</MenuItem>
                    <MenuItem value="STAFF">Staff</MenuItem>
                  </TextField>
                </Grid>
              </Grid>
            )}

            {/* Step 1: Account Details */}
            {activeStep === 1 && (
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Email color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    helperText="Must be at least 8 characters"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Confirm Password"
                    name="password2"
                    type={showPassword2 ? 'text' : 'password'}
                    value={formData.password2}
                    onChange={handleChange}
                    required
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <Lock color="action" />
                        </InputAdornment>
                      ),
                      endAdornment: (
                        <InputAdornment position="end">
                          <IconButton onClick={() => setShowPassword2(!showPassword2)} edge="end">
                            {showPassword2 ? <VisibilityOff /> : <Visibility />}
                          </IconButton>
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
              </Grid>
            )}

            {/* Step 2: Verification */}
            {activeStep === 2 && (
              <Box>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Review Your Information
                </Typography>
                <Paper sx={{ p: 3, backgroundColor: '#f8fafc', mt: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="text.secondary">
                        Name
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        {formData.first_name} {formData.last_name}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="text.secondary">
                        Phone
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        {formData.phone}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="text.secondary">
                        Email
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        {formData.email}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="caption" color="text.secondary">
                        Role
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        {formData.role}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Box>
            )}

            {/* Navigation Buttons */}
            <Box display="flex" justifyContent="space-between" mt={4}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                startIcon={<ArrowBack />}
              >
                Back
              </Button>

              {activeStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  endIcon={loading ? null : <ArrowForward />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  }}
                >
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  endIcon={<ArrowForward />}
                  sx={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  }}
                >
                  Next
                </Button>
              )}
            </Box>
          </form>

          {/* Login Link */}
          <Box mt={3} textAlign="center">
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link component={RouterLink} to="/login" underline="hover" fontWeight="bold">
                Sign In
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;