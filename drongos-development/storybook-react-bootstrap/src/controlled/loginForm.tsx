import React, { useState, useEffect, useCallback } from 'react';

interface LoginFormData {
  email: string;
  password: string;
}

interface FormErrors {
  email?: string;
  password?: string;
}

const LoginForm: React.FC = () => {
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [isTouched, setIsTouched] = useState<{ [key: string]: boolean }>({
    email: false,
    password: false
  });

  const validateForm = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    let isValid = true;

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'This field is required';
      isValid = false;
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Please enter a valid email address';
      isValid = false;
    }

    // Password validation
    if (!formData.password.trim()) {
      newErrors.password = 'This field is required';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [formData]);

  useEffect(() => {
    setIsFormValid(validateForm());
  }, [formData, validateForm]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setIsTouched(prev => ({
      ...prev,
      [name]: true
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle successful form submission here
      console.log('Form submitted:', formData);

      // Reset form after submission
      setFormData({ email: '', password: '' });
      setIsTouched({ email: false, password: false });
      setErrors({}); // Reset errors on successful submission
    }
  };

  const shouldShowError = (fieldName: keyof LoginFormData): boolean => {
    return Boolean(errors[fieldName]) && isTouched[fieldName];
  };

  return (
    <div className="p-4 border rounded container shadow-lg bg-white p-5 fs-5">
      <form onSubmit={handleSubmit} className="needs-validation" noValidate>
        <div className="row mb-3">
          <div className="col-md-3">
            <label htmlFor="email" className="form-label" style={{ 
              fontSize: '16px',
              fontWeight: 'normal',
              fontStyle: 'normal',
              fontFamily: 'Arial',
              color: 'black'
            }}>
              Email
            </label>
          </div>
          <div className="col-md-9">
            <input
              type="email"
              className={`form-control ${shouldShowError('email') ? 'is-invalid' : ''}`}
              id="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                fontSize: '16px',
                fontWeight: 'normal',
                fontStyle: 'normal',
                fontFamily: 'Arial'
              }}
            />
            {shouldShowError('email') && (
              <div className="invalid-feedback">
                {errors.email}
              </div>
            )}
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-3">
            <label htmlFor="password" className="form-label" style={{ 
              fontSize: '16px',
              fontWeight: 'normal',
              fontStyle: 'normal',
              fontFamily: 'Arial',
              color: 'black'
            }}>
              Password
            </label>
          </div>
          <div className="col-md-9">
            <input
              type="password"
              className={`form-control ${shouldShowError('password') ? 'is-invalid' : ''}`}
              id="password"
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                fontSize: '16px',
                fontWeight: 'normal',
                fontStyle: 'normal',
                fontFamily: 'Arial'
              }}
            />
            {shouldShowError('password') && (
              <div className="invalid-feedback">
                {errors.password}
              </div>
            )}
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!isFormValid}
              style={{
                fontSize: '16px',
                fontWeight: 'normal',
                fontStyle: 'normal',
                fontFamily: 'Arial',
                color: 'white'
              }}
            >
              Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
