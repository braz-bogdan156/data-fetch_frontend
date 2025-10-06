export default function StatusBar({
  sentCount,
  completedCount,
  active,
  progress,
}) {
  return (
    <div
      style={{
        marginBottom: "1rem",   
        fontSize: "0.95rem",    
        lineHeight: "1.5",      
      }}
    >
      <strong>Sent:</strong> {sentCount} &nbsp;|&nbsp;
      <strong>Completed:</strong> {completedCount} &nbsp;|&nbsp;
      <strong>Active:</strong> {active} &nbsp;|&nbsp;
      <strong>Progress:</strong> {progress}%
    </div>
  );
}