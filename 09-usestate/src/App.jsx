import React from "react";
import { useState } from "react";

const App = () => {
  const [a, setA] = useState(20);

  return (
    <div className="">
      <div className="font-extrabold w-70 text-9xl h-70 flex items-center justify-center bg-black text-white mb-4">
         {a}
      </div>

      <div className="flex gap-4 justify-center">
        <button
          onClick={() => {
            setA(a + 1);
            console.log(a);
          }}
        >
          Increment a
        </button>
        <button
          onClick={() => {
            setA(a - 1);
            console.log(a);
          }}
        >
          Decrement a
        </button>
      </div>

    </div>
  );
};

export default App;
