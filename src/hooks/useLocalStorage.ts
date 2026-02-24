export const useLocalStorage = () => {
  const getItem = (key: string) => {
    return localStorage.getItem(key);
  };

  const setItem = (key: string, value: any) => {
    let strValue = value;
    if (typeof value !== "string") {
      strValue = JSON.stringify(value);
    }

    localStorage.setItem(key, strValue);
  };

  const removeItem = (key: string) => {
    localStorage.removeItem(key);
  };

  const clear = () => {
    localStorage.clear();
  };

  return [getItem, setItem, removeItem, clear] as const;
};
