import Controls from "./components/Controls";
import StatusBar from "./components/StatusBar";
import ResultList from "./components/ResultList";
import { useStressTest } from "./hooks/useStressTest";
import './styles/global.css';

const API = import.meta.env.VITE_BACKEND_API_URL;

export default function App() {
  const {
    limit,
    setLimit,
    running,
    results,
    sentCount,
    completedCount,
    active,
    progress,
    start,
    stop,
  } = useStressTest(API);

  return (
    <div
      style={{
        padding: "1rem",       
        fontFamily: "sans-serif" 
      }}
    >
      <h2
        style={{
          fontSize: "1.25rem",   
          marginBottom: "0.5rem" 
        }}
      >
        🚀 Fetch Stress Test
      </h2>

      <Controls
        limit={limit}
        setLimit={setLimit}
        start={start}
        stop={stop}
        running={running}
      />

      <StatusBar
        sentCount={sentCount}
        completedCount={completedCount}
        active={active}
        progress={progress}
      />

      <ResultList results={results} />
    </div>
  );
}