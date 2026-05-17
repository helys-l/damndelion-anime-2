import Header from "./components/Header";
import Content from "./components/Content";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div
      className="
        relative
        min-h-screen
        overflow-x-hidden
        bg-[#09090b]
        text-zinc-100
      "
    >
      {/* BACKGROUND */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          -z-10
          overflow-hidden
        "
      >
        {/* BASE */}
        <div
          className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_top,rgba(35,35,45,0.45),transparent_55%)]
          "
        />

        {/* GRID */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.03]
            bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
            bg-size-[22px_22px]
          "
        />

        {/* VIGNETTE */}
        <div
          className="
            absolute
            inset-0
            bg-linear-to-b
            from-black/10
            via-transparent
            to-black/60
          "
        />
      </div>

      {/* LAYOUT */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <main className="flex-1">
          <Content />
        </main>

        <Footer />
      </div>
    </div>
  );
}