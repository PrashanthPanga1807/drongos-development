import React, { useState, useRef } from 'react';

const UncontrolledLoginForm: React.FC = () => {
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [isTouched, setIsTouched] = useState<{ email: boolean; password: boolean }>({
    email: false,
    password: false,
  });

  const handleBlur = (field: keyof typeof isTouched) => {
    setIsTouched((prevState) => ({
      ...prevState,
      [field]: true,
    }));
    validateField(field);
  };

  const validateField = (field: keyof typeof errors) => {
    const newErrors = { ...errors };

    if (field === 'email') {
      const emailValue = emailRef.current?.value.trim() || '';
      if (!emailValue) {
        newErrors.email = 'This field is required';
      } else if (!emailValue.includes('@')) {
        newErrors.email = 'Please enter a valid email address';
      } else {
        newErrors.email = '';
      }
    }

    if (field === 'password') {
      const passwordValue = passwordRef.current?.value.trim() || '';
      if (!passwordValue) {
        newErrors.password = 'This field is required';
      } else {
        newErrors.password = '';
      }
    }

    setErrors(newErrors);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailValue = emailRef.current?.value.trim() || '';
    const passwordValue = passwordRef.current?.value.trim() || '';

    // Validate on submit
    validateField('email');
    validateField('password');

    if (!emailValue || !passwordValue) {
      // If any field is invalid, don't proceed with form submission
      return;
    }

    console.log('Form submitted successfully:', { email: emailValue, password: passwordValue });
  };

  const shouldShowError = (field: keyof typeof errors): boolean => {
    return Boolean(errors[field]) && isTouched[field];
  };

  return (
    <div className="container mt-5">
      <form onSubmit={handleSubmit} className="needs-validation" noValidate>
        <div className="row mb-3">
          <div className="col-md-3">
            <label htmlFor="email-field" className="form-label" style={{ 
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
              id="email-field"
              name="email"
              placeholder="Enter email"
              ref={emailRef}
              onBlur={() => handleBlur('email')}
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
            <label htmlFor="password-field" className="form-label" style={{ 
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
              id="password-field"
              name="password"
              placeholder="Enter password"
              ref={passwordRef}
              onBlur={() => handleBlur('password')}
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
              disabled={!emailRef.current?.value.trim() || !passwordRef.current?.value.trim()}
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

export default UncontrolledLoginForm;
