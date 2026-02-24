import { useEffect, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const InputWithLocalStorage = ({ keyName }: { keyName: string }) => {
  const [getItem, setItem] = useLocalStorage();
  const storedValue = getItem(keyName) ?? "";

  const [value, setValue] = useState(storedValue);

  useEffect(() => {
    setItem(keyName, value);
  }, [value]);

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
