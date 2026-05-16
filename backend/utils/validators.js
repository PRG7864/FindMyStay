// Email validation
const validateEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

// Password validation
const validatePassword = (password) => {
  // Minimum 6 characters
  if (password.length < 6) {
    return {
      valid: false,
      message: 'Password must be at least 6 characters',
    };
  }
  return { valid: true };
};

// Name validation
const validateName = (name) => {
  if (!name || name.trim().length < 2) {
    return {
      valid: false,
      message: 'Name must be at least 2 characters',
    };
  }
  return { valid: true };
};

// Register input validation
const validateRegisterInput = (data) => {
  const { name, email, password, confirmPassword } = data;

  const errors = {};

  // Validate name
  if (!name || name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  // Validate email
  if (!email || !validateEmail(email)) {
    errors.email = 'Please provide a valid email';
  }

  // Validate password
  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  // Validate password confirmation
  if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

// Login input validation
const validateLoginInput = (data) => {
  const { email, password } = data;
  const errors = {};

  if (!email || !validateEmail(email)) {
    errors.email = 'Please provide a valid email';
  }

  if (!password) {
    errors.password = 'Password is required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
};

module.exports = {
  validateEmail,
  validatePassword,
  validateName,
  validateRegisterInput,
  validateLoginInput,
};
