import { ReactNode, useEffect } from "react";
import "./modal.css";

type ModalProps = {
  children: ReactNode;
  isOpen: boolean;
  onRequestClose: () => void;
  onBackdropClick: (e: React.MouseEvent<HTMLDivElement>) => void;
};

export const Modal = ({
  children,
  isOpen,
  onRequestClose,
  onBackdropClick,
}: ModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="custom-modal" onClick={onBackdropClick}>
      <div className="content" role="dialog" aria-modal="true">
        <button
          type="button"
          className="btn-close-modal"
          onClick={onRequestClose}
        >
          x
        </button>
        {children}
      </div>
    </div>
  );
};
