import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./main.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

// Avoid React StrictMode here: in development it intentionally mounts effects
// twice, which can duplicate expensive scene setup while iterating.
createRoot(rootElement).render(<App />);
