import React, { useState } from "react";
import Card from "./Card";

export default function FormState() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.id]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.password_confirmation) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(`Submitted successfully for ${formData.full_name}.`);
    console.log(formData);
  };

  return (
    <Card>
      <h2>Form with useState</h2>

      <form id="info-form" onSubmit={handleSubmit}>
        <p>
          <input
            id="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
          />
        </p>
        <p>
          <input
            id="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </p>
        <p>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />
        </p>
        <p>
          <input
            id="password_confirmation"
            type="password"
            placeholder="Password Confirmation"
            value={formData.password_confirmation}
            onChange={handleChange}
          />
        </p>
        <button type="submit">Submit</button>
      </form>

      {message && <p>{message}</p>}
    </Card>
  );
}