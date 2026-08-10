import React from "react";
import Card from "./Card";

export default function Form() {
  return (
    <Card>
      <h2>Simple Form</h2>

      <form id="info-form">
        <p>
          <label>Full Name</label><br />
          <input id="full_name" name="full_name" type="text" />
        </p>

        <p>
          <label>Email</label><br />
          <input id="email" name="email" type="email" />
        </p>

        <p>
          <label>Password</label><br />
          <input id="password" name="password" type="password" />
        </p>

        <p>
          <label>Password Confirmation</label><br />
          <input
            id="password_confirmation"
            name="password_confirmation"
            type="password"
          />
        </p>

        <button type="submit">Submit</button>
      </form>
    </Card>
  );
}