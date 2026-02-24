import { Modal } from "./components/Modal/Modal";
import { useModal } from "./hooks/useModal/useModal";

export default function App() {
  const { isOpen, onOpen, onClose, onBackdropClick } = useModal();
  return (
    <>
      <Modal
        isOpen={isOpen}
        onRequestClose={onClose}
        onBackdropClick={onBackdropClick}
      >
        <h2>Hello world</h2>
      </Modal>
      <button onClick={onOpen}>Open</button>
      <h1>Custom Hooks</h1>
    </>
  );
}
