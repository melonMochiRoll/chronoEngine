import { useEffect } from "react";

const useBeforeUnload = (when: boolean) => {
  useEffect(() => {
    if (!when) return;

    const beforeUnloadHandler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = true;
    };

    window.addEventListener('beforeunload', beforeUnloadHandler);
    return () => window.removeEventListener('beforeunload', beforeUnloadHandler);
  }, [when]);
};

export default useBeforeUnload;