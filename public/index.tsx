import { useState } from "react";
import { createRoot } from "react-dom/client";
import { AppLayout } from "./layouts/AppLayout";

function App() {
  const [count, setCount] = useState(0);
  const increase = () => setCount((c) => c - 1);

  return (
    <AppLayout>
      <main>
        <h2>{count}</h2>
        <button
          className="text-xl text-blue-500 px-6 py-2 bg-blue-100 rounded-xl"
          onClick={increase}
        >
          increase
        </button>
      </main>
    </AppLayout>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
