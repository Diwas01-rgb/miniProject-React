import { useState } from "react";

const Calculator = () => {
  const [first, setFirst] = useState(0);
  const [second, setSecond] = useState(0);
  const [result, setResult] = useState(0);

  function addition() {
    setResult(Number(first) + Number(second));
  }
  function subtraction() {
    setResult(Number(first) - Number(second));
  }
  function multiply() {
    setResult(Number(first) * Number(second));
  }
  function reset() {
    setFirst(0);
    setSecond(0);
    setResult(0);
  }

  return (
    <div className="w-full h-screen flex flex-col items-center bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mt-3 text-black text-center">
        Mini Calculator
      </h1>

      <div className="flex flex-row justify-center gap-5 mt-4">
        <div className="flex items-center mb-4">
          <label className="text-black text-xl font-bold mr-2">
            First Number:
          </label>
          <input
            type="number"
            value={first}
            onChange={(e) => setFirst(e.target.value)}
            className="border rounded p-2"
          />
        </div>

        <div className="flex items-center mb-4">
          <label className="text-black text-xl mr-2 font-bold">
            Second Number:
          </label>
          <input
            type="number"
            value={second}
            onChange={(e) => setSecond(e.target.value)}
            className="border rounded p-2"
          />
        </div>

        <div className="flex items-center mb-4">
          <label className="text-xl text-black font-bold">
            Result: {result}
          </label>
        </div>
      </div>

      <div className="mt-10">
        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={subtraction}
            className="px-2 py-3 text-white bg-black shadow-lg rounded-xl"
          >
            - Subtraction
          </button>
          <button
            onClick={addition}
            className="px-2 py-3 text-white bg-blue-700 shadow-lg rounded-xl"
          >
            + Addition
          </button>
          <button
            onClick={multiply}
            className="px-2 py-3 text-white bg-slate-400 shadow-lg rounded-xl"
          >
            Multiply
          </button>
          <button
            onClick={reset}
            className="px-2 py-3 text-white bg-gray-400 shadow-lg rounded-xl"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
