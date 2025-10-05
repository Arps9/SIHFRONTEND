import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function HomePage({ file, setFile, handleUpload, output, fetchDocuments }) {
  const navigate = useNavigate();

  const runAction = async (endpoint) => {
    try {
      await handleUpload(endpoint);
      navigate("/response");
    } catch (err) {
      console.error("Upload error:", err);
    }
  };

  return (
    <div className="app-card">
      {/* HERO */}
      <div className="hero">
        <img className="hero-img" src="/metro-train.png" alt="metro" />
        <div className="hero-overlay">
          <div className="hero-header">
            <img className="hero-logo" src="/metro-logo.png" alt="logo" />
            <h1 className="hero-title">KMRL Document Assistant</h1>
          </div>
          <p className="hero-sub">Manage, search, and process documents efficiently 🚇</p>
        </div>
      </div>

      {/* Row 1: File Upload */}
      <div className="upload-row">
        <input
          type="file"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        />
        {file && <div className="file-name">📁 {file.name}</div>}
      </div>

      {/* Row 2: All Buttons */}
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => runAction("upload")}>
          📄 Extract Text
        </button>
        <button className="btn btn-success" onClick={() => runAction("summarize")}>
          ✂ Summarize
        </button>
        <button className="btn btn-secondary" onClick={() => runAction("extract_entities")}>
          🔎 Extract Entities
        </button>
        <button className="btn btn-accent" onClick={fetchDocuments}>
          ⤴ Fetch Documents
        </button>
      </div>

      {/* Backend Response Preview */}
      {output && <pre className="output-pre">{output}</pre>}

      {/* Categories */}
      <h2 className="section-title">Browse by Department</h2>

      {/* Row 1 */}
      <div className="categories-grid row-1">
        <Link to="/Finance" className="card">
          <h2>Finance</h2>
          <p>Click to view documents</p>
        </Link>
        <Link to="/Legal" className="card">
          <h2>Legal</h2>
          <p>Click to view documents</p>
        </Link>
        <Link to="/Technical" className="card">
          <h2>Technical</h2>
          <p>Click to view documents</p>
        </Link>
      </div>

      {/* Row 2 */}
      <div className="categories-grid row-2">
        <Link to="/HR" className="card">
          <h2>HR</h2>
          <p>Click to view documents</p>
        </Link>
        <Link to="/General" className="card">
          <h2>General</h2>
          <p>Click to view documents</p>
        </Link>
      </div>
    </div>
  );
}
