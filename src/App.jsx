import { useState, useEffect } from "react";
import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";
import Cursor from "./components/Cursor";

export default function App() {
  const defaultBg =
    "https://i.pinimg.com/originals/f5/f2/74/f5f27448c036af645c27467c789ad759.gif";

  const [bg, setBg] = useState(localStorage.getItem("bg") || "");

  // 🔥 SYSTEM DETECTION
  const getSystemTheme = () =>
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "system";
  });

  // 🔥 RESOLVE FINAL THEME
  const resolvedTheme =
    theme === "system" ? getSystemTheme() : theme;

  // 🔥 APPLY DARK CLASS (IMPORTANT FIX)
  useEffect(() => {
    const root = document.documentElement;

    if (resolvedTheme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem("theme", theme);
  }, [theme, resolvedTheme]);

  useEffect(() => {
    localStorage.setItem("bg", bg);
  }, [bg]);

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10">
        <img
          src={bg || defaultBg}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <Cursor />

      <Header
        theme={theme}
        setTheme={setTheme}
        bg={bg}
        setBg={setBg}
      />

      <Content />
      <Footer />
    </div>
  );
}