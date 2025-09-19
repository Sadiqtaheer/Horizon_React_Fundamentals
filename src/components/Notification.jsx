import React from "react";

function Notification({ message }) {
  if (!message) return null;
  return (
    <div style={{ background: "#22c55e", padding: "8px", textAlign: "center" }}>
      {message}
    </div>
  );
}

export default Notification;