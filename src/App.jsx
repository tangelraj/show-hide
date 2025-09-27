import React, { useState } from "react";
import ShowHideText from "./ShowHideText";

function App() {
  const [showText, setShowText] = useState(true);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <ShowHideText show={showText} />
      <button
        className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        onClick={() => setShowText(!showText)}
      >
        Toggle Text
      </button>
    </div>
  );
}

export default App;
