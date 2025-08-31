import { useState } from "react";

const Temperature = () => {
  const [value, setValue] = useState(0);
  const [result, setResult] = useState(0);

  function calculate() {
    const f = (Number(value) * 9) / 5 + 32;
    setResult(f);
  }
  return (
    <div className="w-full h-screen">
      <h1 className="text-gray-700 font-bold text-center">
        Calculate Temperature
      </h1>

      <div className="flex justify-center gap-5 mt-8">
        <label className="text-blue-500 font-bold text-2xl ">Celsius:</label>
        <input
          className="border rounded p-2 "
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>

      <div className="flex justify-center mt-4 ">
        <button onClick={calculate} className="px-3 py-2 rounded shadow-xl bg-red-600 text-white">
          Calculate
        </button>
      </div>

      <h2 className="text-center mt-3 text-gray-500 font-bold text-xl">
        Result: {result} °F
      </h2>
    </div>
  );
};

export default Temperature;
