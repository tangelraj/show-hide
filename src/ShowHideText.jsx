import React from "react";

function ShowHideText({ show }) {
  return (
    <div className="p-6 text-center">
      {show && (
        <p className="text-xl font-bold text-indigo-600">Hello, World!</p>
      )}
    </div>
  );
}

export default ShowHideText;
