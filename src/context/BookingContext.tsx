"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

export interface BookingPrefill {
  serviceTitle?: string;
  locality?: string;
  brandOrIssue?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  hasOpenedEver: boolean;
  sessionId: number;
  prefill: BookingPrefill;
  openBooking: (prefill?: BookingPrefill) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpenedEver, setHasOpenedEver] = useState(false);
  const [sessionId, setSessionId] = useState(0);
  const [prefill, setPrefill] = useState<BookingPrefill>({});

  const openBooking = useCallback((nextPrefill?: BookingPrefill) => {
    setPrefill(nextPrefill ?? {});
    setSessionId((n) => n + 1);
    setHasOpenedEver(true);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      isOpen,
      hasOpenedEver,
      sessionId,
      prefill,
      openBooking,
      closeBooking,
    }),
    [isOpen, hasOpenedEver, sessionId, prefill, openBooking, closeBooking]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
