import { ReactNode, useCallback, useEffect, useState } from "react";
import "./modal.css";

/**
 * Accepts modal content to show
 * Provides:
 * 1. Modal content with backdrop
 * 2. Open modal handler
 * 3. Close modal handler
 */

type ModalViewProps = {
  content: ReactNode;
  isOpen: boolean;
  onRequestClose: () => void;
};

const ModalView = ({ content, isOpen, onRequestClose }: ModalViewProps) => {
  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onRequestClose();
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflowState = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = prevOverflowState;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onRequestClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onRequestClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div className="custom-modal" onClick={handleBackdropClick}>
      <div className="content" role="dialog" aria-modal="true">
        <button
          type="button"
          className="btn-close-modal"
          onClick={onRequestClose}
        >
          x
        </button>
        {content}
      </div>
    </div>
  );
};

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  const Modal = ({ content }: { content: ReactNode }) => (
    <ModalView content={content} isOpen={isOpen} onRequestClose={close} />
  );

  return [Modal, open, close, isOpen] as const;
};
