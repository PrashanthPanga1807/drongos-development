import React, { useRef, useState } from 'react';
import '../FormStyles.css'; // Adjust path according to your structure

const UncontrolledForm: React.FC = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  
  const [errors, setErrors] = useState({ name: '', email: '' });

  const validate = () => {
    let hasError = false;
    const newErrors = { name: '', email: '' };

    if (!nameRef.current?.value.trim()) {
      newErrors.name = 'Name is required';
      hasError = true;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRef.current?.value.trim()) {
      newErrors.email = 'Email is required';
      hasError = true;
    } else if (!emailRegex.test(emailRef.current.value)) {
      newErrors.email = 'Email is not valid';
      hasError = true;
    }

    setErrors(newErrors);
    return !hasError;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      console.log('Name:', nameRef.current?.value);
      console.log('Email:', emailRef.current?.value);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-group">
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          ref={nameRef}
          className={errors.name ? 'error' : ''}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          ref={emailRef}
          className={errors.email ? 'error' : ''}
        />
        {errors.email && <span className="error-message">{errors.email}</span>}
      </div>

      <button type="submit" className="submit-button">
        Submit
      </button>
    </form>
  );
};

export default UncontrolledForm;
