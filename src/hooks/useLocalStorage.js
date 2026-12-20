import { useEffect, useState } from "react";

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const savedValue = localStorage.getItem(key);

      return savedValue !== null ? JSON.parse(savedValue) : initialValue;
    } catch (error) {
      console.error("Error reading LocalStorage:", error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving to LocalStorage:", error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
