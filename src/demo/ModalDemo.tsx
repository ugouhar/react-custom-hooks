import { Modal } from "../components/Modal/Modal";
import { useModal } from "../hooks/useModal";

export const ModalDemo = () => {
  const { isOpen, onOpen, onClose, onBackdropClick } = useModal();
  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        onBackdropClick={onBackdropClick}
      >
        <h3>Hello world</h3>
      </Modal>
      <button onClick={onOpen}>Open</button>
      <h2>Custom Hooks</h2>
    </>
  );
};
