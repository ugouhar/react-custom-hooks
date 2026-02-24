import { ReactNode, useState } from "react";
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
  show: boolean;
  onRequestClose: () => void;
};

const ModalView = ({ content, show, onRequestClose }: ModalViewProps) => {
  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onRequestClose();
    }
  };
  return (
    show && (
      <div className="custom-modal" onClick={onBackdropClick}>
        <div className="content">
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
    <ModalView content={content} show={isOpen} onRequestClose={close} />
  );

  return [Modal, open, close] as const;
};
