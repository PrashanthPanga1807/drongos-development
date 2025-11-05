import React, { useState } from 'react';


const Layout2: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Handle form submission logic here
  };

  return (
    <div className="container shadow-lg bg-white p-5 fs-5">
      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <label htmlFor="email" className="col-md-3 col-form-label">
            Email
          </label>
          <div className="col-md-9">
            <input
              type="text"
              className="form-control"
              id="email"
              placeholder="Enter text"
              value={email}
              onChange={handleEmailChange}
              required
              minLength={5}
              maxLength={50}
              pattern="^[a-zA-Z0-9_]+$"
            />
          </div>
        </div>
        <div className="row mb-3">
          <label htmlFor="password" className="col-md-3 col-form-label">
            Password
          </label>
          <div className="col-md-9">
            <input
              type="text"
              className="form-control"
              id="password"
              placeholder="Enter text"
              value={password}
              onChange={handlePasswordChange}
              required
              minLength={5}
              maxLength={50}
              pattern="^[a-zA-Z0-9_]+$"
            />
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <button type="submit" className="btn btn-primary">
              Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
export default Layout2;