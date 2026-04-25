import { useState, useEffect } from "react";

// this is custom hook for storing watched movie, perform similar to useState but for storing data
export function useLocalStorageState(initialState, key) {
  //fetching data from local stotrage from initialrender
  const [value, setValue] = useState(function () {
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialState;
  });

  //saving data in local storage
  useEffect(
    function () {
      localStorage.setItem(key, JSON.stringify(value)); // watched state is already been updated so used directly here
    },
    [value, key],
  );

  return [value, setValue];
}
