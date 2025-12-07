import React, { useState } from "react";

export default function InputForm({ onFetch }) {
  const [asin, setAsin] = useState("");

  return (
    <div style={{ margin: "10px 0", display: "flex", gap: 8 }}>
      <input
        value={asin}
        onChange={(e) => setAsin(e.target.value)}
        placeholder="Enter ASIN (e.g. B07PGL2ZSL)"
        style={{ padding: 10, width: 360, borderRadius: 6, border: "1px solid #ddd" }}
      />
      <button onClick={() => onFetch(asin)} style={{ padding: "10px 14px", borderRadius: 6 }}>Fetch</button>
    </div>
  );
}
