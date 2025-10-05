import React from "react";
import { useParams, Link } from "react-router-dom";

export default function CategoryPage({ documents = [] }) {
  const { category } = useParams();
  const list = (documents || []).filter((d) => d.category === category);

  return (
    <div className="page-wrapper">
      <div style={{ marginBottom: 18 }}>
        <Link to="/" className="btn btn-primary">← Back to Home</Link>
      </div>
      <h1 style={{ marginBottom: 6 }}>{category} Documents</h1>
      <p style={{ marginBottom: 18 }}>
        View all documents uploaded under {category}
      </p>

      <div>
        {list.length === 0 ? (
          <div className="doc-item">No documents in this category yet.</div>
        ) : (
          <ul
            style={{
              listStyle: "disc",
              paddingLeft: "1.5rem",
              margin: 0,
              display: "grid",
              gap: 12,
            }}
          >
            {list.map((d) => (
              <li key={d.id} className="doc-item">
                {d.filename}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
