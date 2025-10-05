import React from "react";
import { Link } from "react-router-dom";

export default function ResponsePage({ output }) {
  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: 12 }}>
        <Link to="/" className="btn btn-primary">← Back to Home</Link>
      </div>
      <h2 style={{ marginTop: 0 }}>Action Result</h2>
      <div className="output-box">
        {output ? output : "No response yet."}
      </div>
    </div>
  );
}
