import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Search,
  Menu,
  X,
  PlaySquare,
  CalendarDays,
  List,
  Tags,
  Home,
} from "lucide-react";

function Header() {
  const navigate = useNavigate();

  const [value, setValue] =
    useState("");

  const [isFocused, setIsFocused] =
    useState(false);

  const [openMenu, setOpenMenu] =
    useState(false);

  // SEARCH ENTER
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const query = value.trim();

      if (query.length < 3) return;

      navigate(`/search/${query}`);

      setIsFocused(false);
    }
  };

  const menus = [
    {
      name: "HOME",
      path: "/",
      icon: <Home size={16} />,
    },
    {
      name: "ONGOING",
      path: "/ongoing",
      icon: <PlaySquare size={16} />,
    },
    {
      name: "SCHEDULE",
      path: "/schedule",
      icon: (
        <CalendarDays size={16} />
      ),
    },
    {
      name: "ANIME LIST",
      path: "/list",
      icon: <List size={16} />,
    },
    {
      name: "GENRES",
      path: "/genre",
      icon: <Tags size={16} />,
    },
  ];

  return (
    <header
      className="
        sticky
        top-0
        z-50
        border-b
        border-zinc-800
        bg-[#0b0b0d]/95
        backdrop-blur-xl
      "
    >
      {/* GRID BG */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-size-[18px_18px]
        "
      />

      {/* CONTAINER */}
      <div
        className="
          relative
          mx-auto
          flex
          h-16
          max-w-360
          items-center
          justify-between
          gap-3
          px-3
          sm:px-4
          lg:px-6
        "
      >
        {/* LEFT */}
        <div
          className="
            flex
            items-center
            gap-3
            shrink-0
          "
        >
          {/* MOBILE BUTTON */}
          <button
            aria-label="Open Menu"
            onClick={() =>
              setOpenMenu(!openMenu)
            }
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              border
              border-zinc-800
              bg-[#151518]
              text-zinc-200
              transition-all
              duration-200
              hover:border-zinc-600
              hover:bg-[#1b1b20]
              lg:hidden
            "
          >
            {openMenu ? (
              <X size={18} />
            ) : (
              <Menu size={18} />
            )}
          </button>

          {/* LOGO */}
          <button
            onClick={() => navigate("/")}
            className="
              flex
              items-center
              gap-3
            "
          >
            <div
              className="
                overflow-hidden
                border
                border-zinc-700
                bg-[#18181b]
              "
            >
              <img
                src="/logo.webp"
                alt="DAMNDELION"
                width="40"
                height="40"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                draggable="false"
                className="
                  h-10
                  w-10
                  object-cover
                "
              />
            </div>

            <div className="hidden sm:block">
              <h1
                className="
                  text-sm
                  font-black
                  tracking-[0.25em]
                  text-white
                "
              >
                DAMNDELION
              </h1>

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.3em]
                  text-zinc-500
                "
              >
                Anime Streaming
              </p>
            </div>
          </button>
        </div>

        {/* SEARCH */}
        <div
          className="
            flex
            flex-1
            justify-center
            min-w-0
          "
        >
          <div
            className={`
              relative
              w-full
              transition-all
              duration-300
              ${
                isFocused
                  ? "max-w-155"
                  : "max-w-125"
              }
            `}
          >
            {/* ICON */}
            <Search
              size={16}
              className="
                absolute
                left-3
                top-1/2
                z-10
                -translate-y-1/2
                text-zinc-500
              "
            />

            {/* INPUT */}
            <input
              value={value}
              onChange={(e) =>
                setValue(e.target.value)
              }
              onFocus={() =>
                setIsFocused(true)
              }
              onBlur={() =>
                setIsFocused(false)
              }
              onKeyDown={handleKeyDown}
              type="text"
              aria-label="Search Anime"
              placeholder="Search anime..."
              className="
                h-11
                w-full
                border
                border-zinc-800
                bg-[#151518]
                pl-10
                pr-4
                text-sm
                text-white
                outline-none
                transition-all
                duration-200
                placeholder:text-zinc-500
                focus:border-zinc-600
                focus:bg-[#1a1a20]
              "
            />
          </div>
        </div>

        {/* DESKTOP MENU */}
        <nav
          aria-label="Desktop Navigation"
          className="
            hidden
            items-center
            gap-2
            lg:flex
          "
        >
          {menus.map((menu) => (
            <button
              key={menu.name}
              onClick={() =>
                navigate(menu.path)
              }
              className="
                flex
                items-center
                gap-2
                border
                border-zinc-800
                bg-[#151518]
                px-4
                py-2.5
                text-[11px]
                font-bold
                tracking-[0.15em]
                text-zinc-200
                transition-all
                duration-200
                hover:border-zinc-600
                hover:bg-[#1b1b20]
              "
            >
              {menu.icon}

              {menu.name}
            </button>
          ))}
        </nav>
      </div>

      {/* MOBILE MENU */}
      {openMenu && (
        <div
          className="
            border-t
            border-zinc-800
            bg-[#0b0b0d]
            lg:hidden
          "
        >
          <nav
            aria-label="Mobile Navigation"
            className="
              mx-auto
              flex
              max-w-360
              flex-col
              gap-2
              p-3
            "
          >
            {menus.map((menu) => (
              <button
                key={menu.name}
                onClick={() => {
                  navigate(menu.path);

                  setOpenMenu(false);
                }}
                className="
                  flex
                  items-center
                  gap-3
                  border
                  border-zinc-800
                  bg-[#151518]
                  px-4
                  py-3
                  text-sm
                  font-bold
                  tracking-[0.15em]
                  text-zinc-200
                  transition-all
                  duration-200
                  hover:border-zinc-600
                  hover:bg-[#1b1b20]
                "
              >
                {menu.icon}

                {menu.name}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;