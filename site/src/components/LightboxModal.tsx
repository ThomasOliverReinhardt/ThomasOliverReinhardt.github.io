import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { X } from "lucide-react";

interface LightboxModalProps {
  src: string;
  alt: string;
  onClose: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function LightboxModal({ src, alt, onClose }: LightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousActive = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab") {
        e.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
      if (previousActive && typeof previousActive.focus === "function") {
        previousActive.focus();
      }
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
      style={{ overscrollBehavior: "contain" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0B0E]/92 p-4 sm:p-8"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.22, ease: EASE_OUT }}
        className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-xl border border-white/15 bg-[#12141A]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="tactile-press absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0A0B0E]/90 text-white hover:bg-[#1644D6]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <img src={src} alt={alt} className="max-h-[85vh] w-auto object-contain" />
      </motion.div>
    </motion.div>
  );
}
