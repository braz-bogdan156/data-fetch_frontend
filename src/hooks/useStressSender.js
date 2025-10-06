import { useRef } from "react";
import { fetchData } from "../utils/api";

export function useStressSender(API, { pushResult, setCompletedCount }) {
  const activeRef = useRef(0);

  async function sendOne(index) {
    try {
      const result = await fetchData(API, index);
      pushResult(result);
    } catch (err) {
      pushResult({ index, ok: false, error: String(err) });
    } finally {
      activeRef.current -= 1;
      setCompletedCount(c => c + 1);
    }
  }

  return { sendOne, activeRef };
}