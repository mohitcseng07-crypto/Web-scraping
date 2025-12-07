import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000/api";

export default function History({ asin }) {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const r = await axios.get(`${API_BASE}/asin/${asin}/history`);
        setRows(r.data.history || []);
      } catch (e) {
        setRows([]);
      }
    }
    if (asin) load();
  }, [asin]);

  if (!rows.length) return <div style={{ marginTop: 10 }}>No history yet.</div>;

  return (
    <div style={{ marginTop: 12 }}>
      <h4>History</h4>
      {rows.map((row) => (
        <div key={row.id} style={{ borderTop: "1px solid #eee", paddingTop: 8, marginTop: 8 }}>
          <div><strong>{new Date(row.created_at).toLocaleString()}</strong></div>
          <div><em>Original title:</em> {row.original_title}</div>
          <div><em>Optimized title:</em> {row.optimized_title}</div>
        </div>
      ))}
    </div>
  );
}
