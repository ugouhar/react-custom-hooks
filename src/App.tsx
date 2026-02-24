import { useModal } from "./hooks/useModal/useModal";

export default function App() {
  const [Modal, open] = useModal();
  return (
    <>
      <Modal content={<>Hello World</>} />
      <button onClick={open}>Open</button>
      <h1>Custom Hooks</h1>
    </>
  );
}
