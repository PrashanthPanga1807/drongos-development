import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

interface RegistrationFormData {
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<RegistrationFormData>({
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.username) newErrors.username = 'Username is required.';
    if (!formData.password) newErrors.password = 'Password is required.';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
    if (!formData.email) newErrors.email = 'Email is required.';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      console.log('Registration Form submitted:', formData);
      setFormData({ username: '', password: '', confirmPassword: '', email: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded container shadow-lg bg-white p-5 fs-5">
      <h3>Registration Form</h3>
      <div className="mb-3">
        <label className="form-label">Username</label>
        <input type="text" name="username" className="form-control" value={formData.username} onChange={handleChange} />
        {errors.username && <div className="text-danger">{errors.username}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} />
        {errors.password && <div className="text-danger">{errors.password}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label">Confirm Password</label>
        <input type="password" name="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} />
        {errors.confirmPassword && <div className="text-danger">{errors.confirmPassword}</div>}
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} />
        {errors.email && <div className="text-danger">{errors.email}</div>}
      </div>
      <button type="submit" className="btn btn-primary">Register</button>
    </form>
  );
};

export default RegistrationForm;
