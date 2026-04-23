import { useEffect, useState } from "react";

function Cursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(40);

  // 🔥 follow mouse
  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  // 🔥 hover detection (global, lebih aman)
  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;

      if (target.closest("button, a")) {
        setSize(70);
      } else {
        setSize(40);
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  return (
    <div
      className="cursor"
      style={{
        left: pos.x,
        top: pos.y,
        width: size,
        height: size,
      }}
    />
  );
}

export default Cursor;