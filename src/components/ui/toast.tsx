"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";

type ToastEntry = { id: number; message: string };

const ToastContext = createContext<((message: string) => void) | null>(null);

export function useToast() {
  const show = useContext(ToastContext);
  if (!show) throw new Error("useToast must be used within ToastProvider");
  return show;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const [leaving, setLeaving] = useState<Set<number>>(new Set());
  const idRef = useRef(0);

  const show = useCallback((message: string) => {
    const id = idRef.current++;
    setToasts((t) => [...t, { id, message }]);
    window.setTimeout(() => {
      setLeaving((s) => new Set(s).add(id));
      window.setTimeout(() => {
        setToasts((t) => t.filter((toast) => toast.id !== id));
        setLeaving((s) => {
          const next = new Set(s);
          next.delete(id);
          return next;
        });
      }, 180);
    }, 2400);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex flex-col items-center gap-2 px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-md bg-[var(--color-ink)] px-4 py-2.5 text-sm font-medium text-white shadow-lg ${
              leaving.has(toast.id) ? "toast-out" : "toast-in"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
