import React, { useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

const UncontrolledContactForm: React.FC = () => {
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = nameRef.current?.value;
    const email = emailRef.current?.value;
    const message = messageRef.current?.value;

    if (!name || !email || !message) {
      alert('Please fill in all fields.');
      return;
    }

    console.log('Contact Form submitted:', { name, email, message });
    nameRef.current!.value = '';
    emailRef.current!.value = '';
    messageRef.current!.value = '';
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded container shadow-lg bg-white p-5 fs-5" >
      <h3>Contact Form</h3>
      <div className="mb-3">
        <label className="form-label">Name</label>
        <input type="text" ref={nameRef} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" ref={emailRef} className="form-control" />
      </div>
      <div className="mb-3">
        <label className="form-label">Message</label>
        <textarea ref={messageRef} className="form-control"></textarea>
      </div>
      <button type="submit" className="btn btn-primary">Send Message</button>
    </form>
  );
};

export default UncontrolledContactForm;
