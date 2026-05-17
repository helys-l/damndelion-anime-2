function HomeSidebar({ menus, navigate }) {
  return (
    <aside
      className="
        mb-4
        space-y-4
        lg:sticky
        lg:top-4
        lg:mb-0
        lg:h-fit
      "
    >
      {/* LOGO */}
      <header
        className="
          border
          border-zinc-800
          bg-[#111114]
          p-4
          shadow-[4px_4px_0px_#000]
        "
      >
        <div className="space-y-3">
          <div>
            <h1 className="text-2xl font-black tracking-[0.2em] text-white">
              DAMNDELION
            </h1>

            <h2 className="mt-1 text-2xl font-black tracking-[0.2em] text-zinc-500">
              ANIME
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
            <span className="h-2 w-2 bg-zinc-300" />
            Anime Streaming
          </div>
        </div>
      </header>

      {/* NAV */}
      <nav
        aria-label="Main Navigation"
        className="
          border
          border-zinc-800
          bg-[#111114]
          p-3
          shadow-[4px_4px_0px_#000]
        "
      >
        <div className="mb-3">
          <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
            Navigation
          </p>
        </div>

        <ul className="space-y-2">
          {menus.map((menu, index) => (
            <li key={index}>
              <button
                onClick={() => navigate(menu.path)}
                className="
                  group
                  relative
                  w-full
                  overflow-hidden
                  border
                  border-zinc-800
                  bg-[#18181b]
                  px-3
                  py-3
                  text-left
                  transition-all
                  duration-300
                  hover:-translate-y-0.5
                  hover:border-zinc-600
                  hover:bg-[#1d1d21]
                "
              >
                {/* GRID EFFECT (baru) */}
                <div
                  className="
                    absolute
                    inset-0
                    opacity-0
                    transition-opacity
                    duration-300
                    group-hover:opacity-[0.06]
                    bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
                    bg-size-[10px_10px]
                  "
                />

                {/* LEFT PIXEL BAR */}
                <div
                  className="
                    absolute
                    left-0
                    top-0
                    h-full
                    w-0.75
                    bg-zinc-700
                    transition-all
                    duration-300
                    group-hover:bg-zinc-200
                  "
                />

                <div className="relative flex items-center justify-between">
                  <span
                    className="
                      text-xs
                      font-bold
                      tracking-[0.18em]
                      text-zinc-200
                    "
                  >
                    {menu.name}
                  </span>

                  <span
                    className="
                      h-2
                      w-2
                      bg-zinc-600
                      transition-all
                      duration-300
                      group-hover:bg-zinc-200
                    "
                  />
                </div>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default HomeSidebar;