export default function ResultList({ results }) {
  return (
    <div
      style={{
        maxHeight: 400,
        overflowY: "auto",
        border: "1px solid #ccc",
        padding: "10px",
        fontFamily: "monospace",
      }}
    >
      {results.map((r, idx) => (
        <div key={`${r.index}-${idx}`} style={{ color: r.ok ? "green" : "red" }}>
          {r.ok
            ? `✅ index:${r.index} → delay:${r.data.delay}ms`
            : `❌ index:${r.index} → ${
                r.status ? "HTTP " + r.status : r.error
              }`}
        </div>
      ))}
    </div>
  );
}