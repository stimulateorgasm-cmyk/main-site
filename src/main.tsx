import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

if (typeof navigator !== 'undefined' && /iPhone|iPad|iPod/.test(navigator.userAgent) && /Telegram/.test(navigator.userAgent)) {
  document.documentElement.classList.add('ios-tg-webview');
  document.documentElement.style.setProperty('--tg-viewport-height', window.innerHeight + 'px');
}

createRoot(document.getElementById("root")!).render(<App />);
