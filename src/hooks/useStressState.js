import { useState } from "react";

export function useStressState(total = 1000) {
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState([]);
  const [sentCount, setSentCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);

  function pushResult(item) {
    setResults(prev => [item, ...prev.slice(0, 199)]);
  }

  return {
    running, setRunning,
    results, pushResult,
    sentCount, setSentCount,
    completedCount, setCompletedCount,
    total
  };
}