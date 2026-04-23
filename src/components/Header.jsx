import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Sun, Moon, Settings, Home } from "lucide-react";

function Header({ theme, setTheme, bg, setBg }) {
  const navigate = useNavigate();

  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [openSettings, setOpenSettings] = useState(false);

  const inputRef = useRef(null);

  // 🔥 shortcut "/"
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "/" && !isFocused) {
        e.preventDefault();
        setIsFocused(true);
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isFocused]);

  // 🔥 search
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const query = value.trim();
      if (query.length < 5) return;

      navigate(`/search/${query}`);
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  // 🔥 theme cycle
  const cycleTheme = () => {
    setTheme((prev) => {
      if (prev === "system") return "dark";
      if (prev === "dark") return "light";
      return "system";
    });
  };

  return (
    <header className="w-full px-4 md:px-6 py-3 flex items-center justify-between 
    bg-black/40 backdrop-blur-md border-b border-white/10 relative z-50">

      {/* LEFT */}
      <div className="flex items-center gap-2 relative">

        <div className="w-9 h-9 rounded-full overflow-hidden border border-white/10 bg-white/10 flex items-center justify-center">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKxQ0OBMdzCh58IkpMc_dmIPVJoprfb9KYNQ&s"
            alt="damndelion"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <span className="hidden md:block text-white text-sm font-extrabold">
          DAMNDELION
        </span>

        {/* SETTINGS */}
        <button
          onClick={() => setOpenSettings(!openSettings)}
          className="ml-2 text-white/70 hover:text-white menu-btn"
        >
          <Settings size={18} />
        </button>

        {openSettings && (
          <div className="absolute top-12 left-0 w-64 p-3 bg-black/90 border border-white/10 rounded-lg flex flex-col gap-3 z-50">

            <button
              onClick={cycleTheme}
              className="flex items-center justify-between px-3 py-2 bg-white/10 text-white text-sm menu-btn"
            >
              Theme
              {theme === "system" && "🖥️"}
              {theme === "dark" && <Moon size={16} />}
              {theme === "light" && <Sun size={16} />}
            </button>

            <input
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              placeholder="Paste background image URL..."
              className="px-3 py-2 text-sm bg-white/10 text-white border border-white/10 outline-none menu-btn"
            />
          </div>
        )}
      </div>

      {/* CENTER SEARCH */}
      <div className="flex-1 flex justify-center px-2 min-w-0">

        <div
          className={`
            relative transition-all duration-300
            ${isFocused ? "w-full md:w-85" : "w-full md:w-55"}
          `}
        >
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyDown={handleKeyDown}
            className="w-full bg-white/10 border border-white/10 
            text-white text-sm px-4 py-2 rounded-full outline-none"
          />

          {/* 🔥 FAKE PLACEHOLDER LOGIC */}
          {value.length === 0 && (
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 text-sm pointer-events-none">
              {isFocused ? "Tulis minimal 5 huruf..." : "Cari anime... ( / )"}
            </span>
          )}
        </div>

      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2">

        <button
          onClick={() => navigate("/")}
          className="hidden md:flex px-4 py-2 text-sm 
          bg-white/10 hover:bg-white/20 
          border border-white/10 text-white font-bold menu-btn"
        >
          HOME
        </button>

        <button
          onClick={() => navigate("/")}
          className="md:hidden w-9 h-9 flex items-center justify-center 
          bg-white/10 border border-white/10 text-white menu-btn"
        >
          <Home size={18} />
        </button>

      </div>
    </header>
  );
}

export default Header;