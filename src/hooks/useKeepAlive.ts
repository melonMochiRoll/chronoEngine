import { useEffect } from "react";

const useKeepAlive = (enabled: boolean, lockName: string) => {
  useEffect(() => {
    if (!enabled || !navigator.locks) return;

    let releaseLock: (() => void) | null = null;
    const lockPromise = new Promise<void>((resolve) => {
      releaseLock = resolve;
    });

    navigator.locks.request(lockName, () => lockPromise);

    return () => {
      releaseLock?.();
    };
  }, [enabled]);
};

export default useKeepAlive;