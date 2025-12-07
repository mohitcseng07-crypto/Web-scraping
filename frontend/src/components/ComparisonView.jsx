import React from "react";

function BulletList({ items }) {
  if (!items || !items.length) return <div style={{ fontStyle: "italic" }}>(none)</div>;
  return <ul>{items.map((b, i) => <li key={i}>{b}</li>)}</ul>;
}

export default function ComparisonView({ original, optimized }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
      <div style={{ background: "#fff", padding: 16, borderRadius: 8 }}>
        <h3>Original</h3>
        <strong>Title</strong>
        <div style={{ marginBottom: 8 }}>{original.title}</div>
        <strong>Bullets</strong>
        <BulletList items={original.bullets} />
        <strong>Description</strong>
        <div style={{ whiteSpace: "pre-wrap" }}>{original.description}</div>
      </div>

      <div style={{ background: "#fff", padding: 16, borderRadius: 8 }}>
        <h3>Optimized</h3>
        {optimized ? (
          <>
            <strong>Title</strong>
            <div style={{ marginBottom: 8 }}>{optimized.title}</div>
            <strong>Bullets</strong>
            <BulletList items={optimized.bullets} />
            <strong>Description</strong>
            <div style={{ whiteSpace: "pre-wrap" }}>{optimized.description}</div>
            <strong>Keywords</strong>
            <div>{(optimized.keywords || []).join(", ")}</div>
          </>
        ) : (
          <div style={{ fontStyle: "italic" }}>Not yet optimized — click Optimize</div>
        )}
      </div>
    </div>
  );
}
