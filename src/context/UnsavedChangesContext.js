"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import ConfirmModal from "@/components/ConfirmModal";

const UnsavedChangesContext = createContext({
  isDirty: false,
  setIsDirty: () => {},
  confirmNavigation: (onConfirm) => {},
});

export function UnsavedChangesProvider({ children }) {
  const [isDirty, setIsDirty] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [pendingCallback, setPendingCallback] = useState(null);

  // Helper to execute action if not dirty, or prompt modal if dirty
  const confirmNavigation = useCallback(
    (onConfirm) => {
      if (isDirty) {
        setPendingCallback(() => onConfirm);
        setModalOpen(true);
      } else {
        if (typeof onConfirm === "function") {
          onConfirm();
        }
      }
    },
    [isDirty]
  );

  const handleConfirmExit = () => {
    setIsDirty(false);
    setModalOpen(false);
    if (pendingCallback) {
      const cb = pendingCallback;
      setPendingCallback(null);
      cb();
    }
  };

  const handleCancelExit = () => {
    setModalOpen(false);
    setPendingCallback(null);
  };

  // Browser reload / tab close listener
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (isDirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [isDirty]);

  return (
    <UnsavedChangesContext.Provider
      value={{
        isDirty,
        setIsDirty,
        confirmNavigation,
      }}
    >
      {children}

      <ConfirmModal
        open={modalOpen}
        onClose={handleCancelExit}
        onConfirm={handleConfirmExit}
        title="مغادرة دون حفظ التغييرات؟"
        description="هل أنت متأكد من رغبتك في الخروج؟ سيتم تجاهل جميع التعديلات والإضافات التي قمت بها ولم تقم بحفظها."
        confirmText="نعم، خروج بدون حفظ"
        cancelText="تراجع ومتابعة التعديل"
      />
    </UnsavedChangesContext.Provider>
  );
}

export function useUnsavedChanges() {
  return useContext(UnsavedChangesContext);
}
