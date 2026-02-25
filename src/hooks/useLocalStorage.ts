import { useEffect, useState } from "react";

export const useLocalStorage = (key: string) => {
  const [value, _setValue] = useState("");

  useEffect(() => {
    _setValue(localStorage.getItem(key) ?? "");
  }, [key]);

  const setValue = (value: string) => {
    _setValue(value);

    localStorage.setItem(key, value);
  };

  return [value, setValue] as const;
};
