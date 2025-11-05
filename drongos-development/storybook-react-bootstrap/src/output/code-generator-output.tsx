import React, { useState } from 'react';
import { useForm } from 'react-hook-form';

interface FormData {
  UserName: string;
  EmailAddress: string;
  Password: string;
  checkbox: boolean;
}

const CodeGeneratorOutput: React.FC = ()  => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    mode: 'onTouched',
    criteriaMode: 'all',
    defaultValues: {},
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
  };

  const isButtonDisabled = Object.keys(errors).length > 0;

  return (
    <div className="container shadow-lg bg-white p-5 fs-5 mt-5">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col-md-12">
            <div className="d-flex justify-content-center">
              <label style={{ color: 'black', fontSize: '30px', fontWeight: 'bold', fontStyle: 'normal', fontFamily: 'Trebuchet MS' }}>
                Register
              </label>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <label style={{ color: 'black', fontSize: '20px', fontWeight: 'normal', fontStyle: 'normal', fontFamily: 'Trebuchet MS' }}>
              First Name
            </label>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
             <label style={{ color: 'black', fontSize: '20px', fontWeight: 'normal', fontStyle: 'normal', fontFamily: 'Trebuchet MS' }}>
              Last Name
            </label>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
            <div className="input-group">
              <span className="input-group-text">
                <i className="fa fa-user"></i>
              </span>
              <input
                type="text"
                className={`form-control ${errors.UserName ? 'is-invalid' : ''}`}
                placeholder="User Name"
                style={{ fontSize: '16px', fontWeight: 'normal', fontStyle: 'normal', fontFamily: 'Trebuchet MS' }}
                {...register('UserName', {
                  required: 'This field is required',
                  minLength: { value: 2, message: 'Minimum length is 2' },
                  maxLength: { value: 50, message: 'Maximum length is 50' },
                  pattern: {
                    value: /^[a-zA-Z0-9_]+$/,
                    message: 'Field must contain only letters, numbers, and underscores',
                  },
                })}
              />
                {errors.UserName && (
            <div className="invalid-feedback">{errors.UserName.message}</div>
          )}
            </div>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
             <div className="input-group">
              <span className="input-group-text">
                <i className="fas fa-envelope"></i>
              </span>
            <input
              type="email"
              className={`form-control ${errors.EmailAddress ? 'is-invalid' : ''}`}
              placeholder="Email Address"
              style={{ fontSize: '16px', fontFamily: 'Trebuchet MS' }}
              {...register('EmailAddress', {
                required: 'This field is required',
                minLength: { value: 5, message: 'Minimum length is 5' },
                maxLength: { value: 50, message: 'Maximum length is 50' },
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: 'Invalid email address',
                },
              })}
            />
            {errors.EmailAddress && (
            <div className="invalid-feedback">{errors.EmailAddress.message}</div>
          )}
             </div>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
           <div className="input-group">
              <span className="input-group-text">
                <i className="fa fa-lock"></i>
              </span>
            <input
              type="password"
              className={`form-control ${errors.Password ? 'is-invalid' : ''}`}
              placeholder="Password"
              style={{ fontSize: '16px', fontWeight: 'normal', fontStyle: 'normal', fontFamily: 'Trebuchet MS' }}
              {...register('Password', {
                required: 'This field is required',
                minLength: { value: 5, message: 'Minimum length is 5' },
                maxLength: { value: 50, message: 'Maximum length is 50' },
                pattern: {
                  value: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                  message:
                    'Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character',
                },
              })}
            />
            {errors.Password && (
            <div className="invalid-feedback">{errors.Password.message}</div>
          )}
           </div>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
            <input
              className={`form-check-input ${errors.checkbox ? 'is-invalid' : ''}`}
              type="checkbox"
              style={{ fontSize: '16px', fontWeight: 'normal', fontStyle: 'normal', fontFamily: 'Trebuchet MS' }}
              {...register('checkbox', {
                required: 'Please agree to terms and conditions'
              })}
              
            />
              <label className="form-check-label" htmlFor="checkbox">I agree to terms and conditions.</label>
                 {errors.checkbox && (
            <div className="invalid-feedback">{errors.checkbox.message}</div>
          )}
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
            <div className="d-flex justify-content-center">
              <button type="submit" className="btn btn-primary" disabled={isButtonDisabled}>
                Create Account
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CodeGeneratorOutput;