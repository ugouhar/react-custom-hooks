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
  const onBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onRequestClose();
    }
  };

  const handleEscPress = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onRequestClose();
      }
    },
    [onRequestClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleEscPress);
    }
    return () => document.removeEventListener("keydown", handleEscPress);
  }, [isOpen, handleEscPress]);

  return (
    isOpen && (
      <div className="custom-modal" onClick={onBackdropClick}>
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
    )
  );
};

export const useModal = () => {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  const Modal = ({ content }: { content: ReactNode }) => (
    <ModalView content={content} isOpen={isOpen} onRequestClose={close} />
  );

  return [Modal, open, close] as const;
};
