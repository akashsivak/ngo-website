import React, { useState } from 'react';

function VolunteerForm() {
  const [form, setForm] = useState({ name: '', email: '', interest: '' });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    alert(`Thanks for signing up, ${form.name}!`);
  };

  return (
    <section id="volunteer" className="py-5 bg-light">
      <div className="container">
        <h2>Volunteer With Us</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input name="name" type="text" className="form-control" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input name="email" type="email" className="form-control" onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Why do you want to volunteer?</label>
            <textarea name="interest" className="form-control" rows="3" onChange={handleChange}></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>
      </div>
    </section>
  );
}

export default VolunteerForm;
