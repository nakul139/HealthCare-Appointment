import React, { useState } from "react";

const AppointmentForm = () => {
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.time) {
      alert("Please fill all fields.");
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className="mt-4 text-green-600">Appointment booked successfully!</p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 space-y-2">
      <input
        name="name"
        onChange={handleChange}
        placeholder="Name"
        className="p-2 w-full border rounded"
      />
      <input
        name="email"
        onChange={handleChange}
        placeholder="Email"
        className="p-2 w-full border rounded"
      />
      <input
        name="date"
        type="date"
        onChange={handleChange}
        className="p-2 w-full border rounded"
      />
      <input
        name="time"
        type="time"
        onChange={handleChange}
        className="p-2 w-full border rounded"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white py-2 px-4 rounded"
      >
        Confirm Appointment
      </button>
    </form>
  );
};

export default AppointmentForm;
