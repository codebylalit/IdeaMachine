"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export interface ToastMessage {
  id: number;
  text: string;
  tone: "success" | "error";
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center sm:inset-x-auto sm:bottom-5 sm:right-5 sm:justify-end sm:max-w-sm"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-center gap-2.5 rounded-full border-[1.5px] border-ink px-4 py-2.5 text-xs sm:text-sm font-bold text-ink shadow-[3px_3px_0px_#252321] ${
              toast.tone === "error" ? "bg-soft-pink" : "bg-butter-yellow"
            }`}
          >
            {toast.tone === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" strokeWidth={2.2} />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
