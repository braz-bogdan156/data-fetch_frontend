import { useState } from "react";
import { useStressState } from "./useStressState";
import { useStressSender } from "./useStressSender";
import { useStressController } from "./useStressController";

const TOTAL = 1000;

export function useStressTest(API) {
  const [limit, setLimit] = useState(10);

  const {
    running, setRunning,
    results, pushResult,
    sentCount, setSentCount,
    completedCount, setCompletedCount,
    total
  } = useStressState(TOTAL);

  const { sendOne, activeRef } = useStressSender(API, { pushResult, setCompletedCount });

  const { start, stop } = useStressController({
    limit, setSentCount, setRunning,
    total, sendOne, activeRef
  });

  return {
    limit, setLimit,
    running, results,
    sentCount, completedCount,
    active: activeRef.current,
    progress: ((completedCount / total) * 100).toFixed(1),
    start, stop
  };  
};
