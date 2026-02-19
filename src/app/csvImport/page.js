"use client";

import { useState } from "react";

export default function CsvImportPage() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file first.");
      return;
    }

    // 🔹 Later this will send file to backend API
    const formData = new FormData();
    formData.append("file", file);

    try {
      // Example future API route
      // await fetch("/api/csv-import", {
      //   method: "POST",
      //   body: formData,
      // });

      setMessage("File ready to upload (backend not connected yet).");
    } catch (err) {
      setMessage("Upload failed.");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>CSV Import</h1>

      <div style={{ marginTop: "20px" }}>
        <input type="file" accept=".csv" onChange={handleFileChange} />
      </div>

      {file && (
        <p style={{ marginTop: "10px" }}>
          Selected File: <strong>{file.name}</strong>
        </p>
      )}

      <button
        onClick={handleUpload}
        style={{
          marginTop: "15px",
          padding: "8px 16px",
          background: "#0b2d52",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Upload
      </button>

      {message && (
        <p style={{ marginTop: "15px", color: "#0b2d52" }}>{message}</p>
      )}
    </div>
  );
}
