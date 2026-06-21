import { useState } from "react";

export function useTheme() {
  const [dark, setDark] = useState(true);
  const toggleTheme = () => setDark((prev) => !prev);
  return { dark, toggleTheme };
}
