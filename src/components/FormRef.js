import React, { useRef, useState } from "react";
import Card from "./Card";

export default function FormRef() {
  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const passwordConfirmationRef = useRef(null);
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (passwordRef.current.value !== passwordConfirmationRef.current.value) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(`Submitted successfully for ${fullNameRef.current.value}.`);
    console.log({
      fullName: fullNameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
    });
  };

  return (
    <Card>
      <h2>Form with useRef</h2>

      <form id="info-form" onSubmit={handleSubmit}>
        <p><input ref={fullNameRef} id="full_name" placeholder="Full Name" /></p>
        <p><input ref={emailRef} id="email" type="email" placeholder="Email" /></p>
        <p><input ref={passwordRef} id="password" type="password" placeholder="Password" /></p>
        <p>
          <input
            ref={passwordConfirmationRef}
            id="password_confirmation"
            type="password"
            placeholder="Password Confirmation"
          />
        </p>
        <button type="submit">Submit</button>
      </form>

      {message && <p>{message}</p>}
    </Card>
  );
}