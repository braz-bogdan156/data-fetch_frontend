import { useRef, useEffect } from "react";

export function useStressController({
  limit, setSentCount, setRunning,
  total, sendOne, activeRef
}) {
  const sentRef = useRef(0);
  const abortRef = useRef(false);
  const rateTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (rateTimer.current) clearInterval(rateTimer.current);
      abortRef.current = true;
    };
  }, []);

  function start() {
    const lim = Number(limit);
    const concurrency = lim <= 0 ? 1 : lim;
    const rate = lim <= 0 ? 1 : lim;

    sentRef.current = 0;
    activeRef.current = 0;
    abortRef.current = false;
    setRunning(true);

    if (rateTimer.current) clearInterval(rateTimer.current);

    rateTimer.current = setInterval(() => {
      for (let i = 0; i < rate; i++) {
        if (
          activeRef.current < concurrency &&
          sentRef.current < total &&
          !abortRef.current
        ) {
          sendOne(sentRef.current + 1);
          sentRef.current += 1;
          setSentCount(sentRef.current);
          activeRef.current += 1;
        }
      }
    }, 1000);

    for (let i = 0; i < rate; i++) {
      if (sentRef.current < total) {
        sendOne(sentRef.current + 1);
        sentRef.current += 1;
        setSentCount(sentRef.current);
        activeRef.current += 1;
      }
    }
  }

  function stop() {
    abortRef.current = true;
    setRunning(false);
    if (rateTimer.current) clearInterval(rateTimer.current);
  }

  return { start, stop, abortRef, sentRef, rateTimer };
}