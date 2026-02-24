import { ReactNode, useState } from "react";
import "./modal.css";

/**
 * Accepts modal content to show
 * Provides:
 * 1. Modal content with backdrop
 * 2. Open modal handler
 * 3. Close modal handler
 */
export const useModal = () => {
  const [show, setShow] = useState(false);

  const open = () => setShow(true);
  const close = () => setShow(false);

  const handleCloseModal = (e) => {
    if (e.target.className.includes("custom-modal")) {
      close();
    }
  };

  const Modal = ({ content }: { content: ReactNode }) =>
    show && (
      <div className="custom-modal abc" onClick={handleCloseModal}>
        <div className="content">
          <button className="btn-close-modal" onClick={close}>
            x
          </button>
          {content}
        </div>
      </div>
    );

  return [Modal, open, close] as const;
};
