import React from "react";

export default function Card({ children }) {
  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "30px auto",
        padding: "24px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      {children}
    </div>
  );
}