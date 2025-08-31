import { useState } from "react";

function BackgroundChanger() {
  const [color, setColor] = useState("grey");

  const defaultColor = "grey";
  function resetColor() {
    setColor(defaultColor);
  }

  return (
    <div
      className="w-full h-svh duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="flex justify-center px-2 pb-6 mt-6">
        <div className="flex flex-wrap justify-center bg-white px-4 py-3 gap-5 shadow-xl mt-6 rounded-xl">
          <button
            onClick={() => setColor("red")}
            className="px-4 py-2 rounded-xl bg-red-500 text-white"
          >
            Red
          </button>
          <button
            onClick={() => setColor("blue")}
            className="px-4 py-2 rounded-xl bg-blue-500 text-white"
          >
            Blue
          </button>
          <button
            onClick={() => setColor("black")}
            className="px-4 py-2 rounded-xl bg-black text-white"
          >
            Black
          </button>
          <button
            onClick={() => setColor("white")}
            className="px-4 py-2 rounded-xl bg-white text-black border"
          >
            White
          </button>
          <button
            onClick={() => setColor("pink")}
            className="px-4 py-2 rounded-xl bg-pink-500 text-white"
          >
            Pink
          </button>
          <button
            onClick={() => setColor("green")}
            className="px-4 py-2 rounded-xl bg-green-500 text-white"
          >
            Green
          </button>
          <button
            onClick={() => setColor("purple")}
            className="px-4 py-2 rounded-xl bg-purple-500 text-white"
          >
            Purple
          </button>
          <button
            onClick={() => setColor("orange")}
            className="px-4 py-2 rounded-xl bg-orange-500 text-white"
          >
            Orange
          </button>
          <button
            onClick={resetColor}
            className="px-4 py-2 rounded-xl bg-gray-500 text-white"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default BackgroundChanger;
