import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import CategoryPage from "./components/CategoryPage";
import ResponsePage from "./components/ResponsePage";

const API_URL = "http://127.0.0.1:8000";

export default function App() {
  const [file, setFile] = useState(null);
  const [output, setOutput] = useState("");
  const [documents, setDocuments] = useState([]);

  // fetch documents list
  const fetchDocuments = async () => {
    try {
      const resp = await fetch(`${API_URL}/documents/`);
      if (!resp.ok) throw new Error("fetch docs error");
      const data = await resp.json();
      setDocuments(data);
    } catch (err) {
      console.warn("fetchDocuments failed", err);
    }
  };

  useEffect(() => {
    // initial fetch (safe if backend offline — catches)
    fetchDocuments();
  }, []);

  // called by HomePage; returns parsed JSON if needed
  const handleUpload = async (endpoint) => {
    if (!file && endpoint !== "fetch_documents") {
      alert("Please choose a file first.");
      return;
    }

    try {
      if (endpoint === "fetch_documents") {
        await fetchDocuments();
        setOutput("Fetched latest documents list.");
        return;
      }

      const form = new FormData();
      form.append("file", file);

      const resp = await fetch(`${API_URL}/${endpoint}/`, {
        method: "POST",
        body: form,
      });
      const data = await resp.json();
      // keep output human-readable
      const pretty = typeof data === "object" ? JSON.stringify(data, null, 2) : String(data);
      setOutput(pretty);

      // refresh docs after successful upload
      await fetchDocuments();
      return data;
    } catch (err) {
      console.error("Upload error:", err);
      setOutput("Error: " + (err.message || err));
      throw err;
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <HomePage
            file={file}
            setFile={setFile}
            handleUpload={handleUpload}
            output={output}
            fetchDocuments={fetchDocuments}
          />
        }/>
        <Route path="/:category" element={<CategoryPage documents={documents} />} />
        <Route path="/response" element={<ResponsePage output={output} />} />
      </Routes>
    </Router>
  );
}
