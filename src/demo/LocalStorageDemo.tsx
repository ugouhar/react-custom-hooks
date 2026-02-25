import { useLocalStorage } from "../hooks/useLocalStorage";

const InputWithLocalStorage = ({ keyName }: { keyName: string }) => {
  const [value, setValue] = useLocalStorage(keyName);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return <input value={value} onChange={handleInput} />;
};

export const LocalStorageDemo = () => {
  return (
    <>
      <h2>Local storage demo</h2>
      <div>
        First name: <InputWithLocalStorage keyName="first-name" />
      </div>
      <div>
        Last name: <InputWithLocalStorage keyName="last-name" />
      </div>
    </>
  );
};
