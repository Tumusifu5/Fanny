import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const navigate = useNavigate();

  // Styles
  const styles = {
    container: {
      maxWidth: '600px',
      width: '90%',
      background: 'white',
      borderRadius: '10px',
      boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
      padding: '30px',
      margin: '0 auto',
      marginTop: '7rem'
    },
    title: {
      color: '#333',
      marginBottom: '20px',
      textAlign: 'center',
      fontFamily:'poopins, sans-serif',
      fontSize:'29px'
    },
    formGroup: {
      marginBottom: '20px',
    },
    label: {
      display: 'block',
      marginBottom: '5px',
      color: '#2c2929',
      fontWeight: 'bold',
    },
    input: {
      width: '100%',
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      fontSize: '16px',
      transition: 'border-color 0.3s',
      outline: 'none',
    },
    inputFocus: {
      borderColor: '#667eea',
    },
    errorText: {
      color: '#c33',
      fontSize: '14px',
      marginTop: '5px',
    },
    errorMessage: {
      background: '#fee',
      color: '#c33',
      padding: '10px',
      borderRadius: '5px',
      marginBottom: '20px',
      fontSize: '14px',
    },
    button: {
      background: 'green',
      color: 'white',
      border: 'none',
      fontsize:"33px",
      padding: '12px 20px',
      borderRadius: '5px',
      fontSize: '16px',
      cursor: 'pointer',
      width: '104%',
    },
    buttonHover: {
      transform: 'translateY(-2px)',
    }
  };

  useEffect(() => {
    // Check if user is already logged in
    const user = localStorage.getItem('loggedInUser');
    if (user) {
      navigate('/products');
    }
  }, [navigate]);

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!email.includes('@gmail.com')) {
      newErrors.email = 'Email must contain "@gmail.com"';
    }

    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoginError('');

    if (validateForm()) {
      // Save user info to localStorage
      const userData = {
        email: email,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem('loggedInUser', JSON.stringify(userData));
      navigate('/products');
    }
  };

  // Handle input focus styles
  const [focusedField, setFocusedField] = useState(null);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login to Your Account</h2>
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            placeholder="Enter your email"
            style={{
              ...styles.input,
              ...(focusedField === 'email' && styles.inputFocus)
            }}
          />
          {errors.email && <div style={styles.errorText}>{errors.email}</div>}
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setFocusedField('password')}
            onBlur={() => setFocusedField(null)}
            placeholder="Enter your password (min 6 characters)"
            style={{
              ...styles.input,
              ...(focusedField === 'password' && styles.inputFocus)
            }}
          />
          {errors.password && <div style={styles.errorText}>{errors.password}</div>}
        </div>

        {loginError && <div style={styles.errorMessage}>{loginError}</div>}

        <button 
          type="submit" 
          style={styles.button}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;