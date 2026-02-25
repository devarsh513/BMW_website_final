import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
// model-viewer is loaded via script in index.html so the custom element is defined before first paint

createRoot(document.getElementById("root")!).render(<App />);
