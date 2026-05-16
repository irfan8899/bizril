import { useEffect, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function Modal({
  open,
  title,
  onClose,
  children,
  width = 500,
  maxWidth = "90vw",
  showFooter = true,
  footerActions = null,
  closeOnOverlayClick = true,
  closeOnEsc = true,
  size = "md", // sm, md, lg, xl, full
}) {
  const [isClosing, setIsClosing] = useState(false);

  // Size mapping
  const sizeMap = {
    sm: 400,
    md: 500,
    lg: 700,
    xl: 900,
    full: "95vw",
  };

  const modalWidth = sizeMap[size] || width;

  // ESC Key Close
  useEffect(() => {
    if (!closeOnEsc) return;

    const handleEsc = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    if (open) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [open, closeOnEsc]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 200);
  };

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!open) return null;

  return (
    <div
      className={`fixed inset-0 z-[1000] flex items-center justify-center p-4 transition-all duration-200 ${
        isClosing ? "opacity-0" : "opacity-100"
      }`}
      style={{
        background: "rgba(0, 0, 0, 0.7)",
        backdropFilter: "blur(4px)",
      }}
      onClick={handleOverlayClick}
    >
      <div
        className={`relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-white/10 transition-all duration-200 ${
          isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100"
        }`}
        style={{ width: modalWidth, maxWidth: maxWidth }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">
            {title}
          </h3>
          <button
            onClick={handleClose}
            className="p-1 text-gray-400 transition-colors rounded-lg hover:bg-white/10 hover:text-white"
            aria-label="Close"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="px-6 py-5 max-h-[70vh] overflow-y-auto custom-scroll">
          {children}
        </div>

        {/* Footer */}
        {showFooter && (
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-black/20">
            {footerActions ? (
              footerActions
            ) : (
              <>
                <button
                  onClick={handleClose}
                  className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-xl hover:bg-white/10"
                >
                  Batal
                </button>
                <button
                  onClick={handleClose}
                  className="px-4 py-2 text-sm font-medium text-black transition-colors rounded-xl bg-[#D4AF37] hover:bg-[#C59B27]"
                >
                  Tutup
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        .custom-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scroll::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: rgba(212, 175, 55, 0.4);
          border-radius: 10px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(212, 175, 55, 0.6);
        }
      `}</style>
    </div>
  );
}

// ================= SUB COMPONENTS =================

// Modal Header dengan custom action
export function ModalHeader({ title, onClose, action }) {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <div className="flex items-center gap-2">
        {action}
        <button
          onClick={onClose}
          className="p-1 text-gray-400 transition-colors rounded-lg hover:bg-white/10 hover:text-white"
        >
          <XMarkIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// Modal Body
export function ModalBody({ children, className = "" }) {
  return (
    <div className={`px-6 py-5 max-h-[60vh] overflow-y-auto custom-scroll ${className}`}>
      {children}
    </div>
  );
}

// Modal Footer
export function ModalFooter({ children, onClose }) {
  return (
    <div className="flex justify-end gap-3 px-6 py-4 border-t border-white/10 bg-black/20">
      {children || (
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-xl hover:bg-white/10"
          >
            Batal
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-black transition-colors rounded-xl bg-[#D4AF37] hover:bg-[#C59B27]"
          >
            Tutup
          </button>
        </>
      )}
    </div>
  );
}

// ================= CONFIRM MODAL =================
export function ConfirmModal({
  open,
  title,
  message,
  onConfirm,
  onCancel,
  confirmText = "Konfirmasi",
  cancelText = "Batal",
  confirmVariant = "danger", // danger, primary, success
}) {
  const variantStyles = {
    danger: "bg-red-500 hover:bg-red-600 text-white",
    primary: "bg-[#D4AF37] hover:bg-[#C59B27] text-black",
    success: "bg-green-500 hover:bg-green-600 text-white",
  };

  return (
    <Modal
      open={open}
      title={title}
      onClose={onCancel}
      width={400}
      showFooter={false}
    >
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 rounded-full bg-red-500/20">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
        <p className="text-gray-300">{message}</p>
      </div>
      <div className="flex justify-end gap-3 mt-6">
        <button
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-400 transition-colors rounded-xl hover:bg-white/10"
        >
          {cancelText}
        </button>
        <button
          onClick={() => {
            onConfirm();
            onCancel();
          }}
          className={`px-4 py-2 text-sm font-medium transition-colors rounded-xl ${variantStyles[confirmVariant]}`}
        >
          {confirmText}
        </button>
      </div>
    </Modal>
  );
}