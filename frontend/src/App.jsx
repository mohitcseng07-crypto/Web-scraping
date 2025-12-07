import React, { useState } from "react";
import InputForm from "./components/InputForm";
import ComparisonView from "./components/ComparisonView";
import History from "./components/History";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export default function App() {
  const [original, setOriginal] = useState(null);
  const [optimized, setOptimized] = useState(null);
  const [asin, setAsin] = useState("");

  async function handleFetch(as) {
    setAsin(as);
    setOptimized(null);
    try {
      const resp = await axios.post(`${API_BASE}/asin/fetch`, { asin: as });
      setOriginal(resp.data);
    } catch (e) {
      alert("Failed to fetch. Amazon blocks scraping in many regions. See README.");
    }
  }

  async function handleOptimize() {
    if (!original) return;
    try {
      const resp = await axios.post(`${API_BASE}/asin/optimize`, {
        asin: original.asin,
        title: original.title,
        bullets: original.bullets,
        description: original.description
      });
      setOptimized(resp.data.optimized);
    } catch (e) {
      alert("Optimization failed: " + (e.response?.data?.error || e.message));
    }
  }

  return (
    <div className="container">
      <h1>SalesDuo — Amazon Listing Optimizer</h1>
      <InputForm onFetch={handleFetch} />
      {original && (
        <>
          <div style={{ margin: "12px 0" }}>
            <button onClick={handleOptimize} style={{ padding: "8px 12px" }}>Optimize</button>
          </div>
          <ComparisonView original={original} optimized={optimized} />
          <History asin={asin} />
        </>
      )}
    </div>
  );
}
