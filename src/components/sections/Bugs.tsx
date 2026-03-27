import { useState } from "react";

export default function Bugs() {
  const [showError, setShowError] = useState(false);

  return (
    <section className="h-screen flex flex-col justify-center items-center">

      <h2 className="text-4xl font-bold">Then Bugs Happened 💀</h2>

      <button 
        onClick={() => setShowError(!showError)}
        className="mt-6 px-4 py-2 bg-red-500 rounded"
      >
        Click to Debug
      </button>

      {showError && (
        <div className="mt-4 bg-gray-800 p-4 rounded">
          ❌ Error: Motivation not found
        </div>
      )}

    </section>
  );
}