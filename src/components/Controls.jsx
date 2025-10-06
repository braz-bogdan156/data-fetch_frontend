export default function Controls({ limit, setLimit, start, stop, running }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "0.5rem",        
        marginBottom: "1rem", 
        alignItems: "center"
      }}
    >
      <label>
        Rate (req/sec):&nbsp;
        <input
          type="number"
          min="1"
          max="100"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
          disabled={running}
          style={{ marginRight: "0.5rem" }}
        />
      </label>
      <button onClick={start} disabled={running} style={{ marginRight: "0.5rem" }}>
        Start
      </button>
      <button onClick={stop} disabled={!running}>
        Stop
      </button>
    </div>
  );
}