"use client";

import { useCallback, useState } from "react";

export interface UseOpenReturn {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export function useOpen(initialOpen = false): UseOpenReturn {
  const [isOpen, setIsOpen] = useState<boolean>(initialOpen);

  const open = useCallback(() => {
    setIsOpen(true);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    open,
    close,
  };
}

export default useOpen;
