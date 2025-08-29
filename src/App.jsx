import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Body from './components/Body.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [users, setUsers] = useState([]);

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!isLogin && (!formData.name || formData.name.trim().length < 2)) {
      newErrors.name = 'Name must be at least 2 characters long';
    }

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }

    if (!isLogin) {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    if (isLogin) {
      // Login logic
      const user = users.find(u => u.email === formData.email && u.password === formData.password);
      if (user) {
        setIsLoggedIn(true);
      } else {
        setErrors({ email: 'Invalid email or password' });
      }
    } else {
      // Signup logic
      const existingUser = users.find(u => u.email === formData.email);
      if (existingUser) {
        setErrors({ email: 'User with this email already exists' });
        return;
      }
      
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        password: formData.password
      };
      
      setUsers(prev => [...prev, newUser]);
      setIsLogin(true);
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
      alert('Account created successfully! Please log in.');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    setErrors({});
  };

  const currentUser = users.find(u => u.email === formData.email);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        {/* Header Section */}
        <Header 
          isLogin={isLogin}
          isLoggedIn={isLoggedIn}
          currentUser={currentUser}
        />

        {/* Body Section */}
        <Body 
          isLogin={isLogin}
          isLoggedIn={isLoggedIn}
          formData={formData}
          errors={errors}
          showPassword={showPassword}
          showConfirmPassword={showConfirmPassword}
          currentUser={currentUser}
          onInputChange={handleInputChange}
          onTogglePassword={() => setShowPassword(!showPassword)}
          onToggleConfirmPassword={() => setShowConfirmPassword(!showConfirmPassword)}
          onSubmit={handleSubmit}
          onLogout={handleLogout}
        />

        {/* Footer Section */}
        <Footer 
          isLogin={isLogin}
          isLoggedIn={isLoggedIn}
          onToggleMode={toggleMode}
        />
      </div>
    </div>
  );
};

export default App;