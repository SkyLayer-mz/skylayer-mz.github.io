import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App.jsx"
import "./index.css"

const root = document.getElementById("root")
const pathname = window.location.pathname.replace(/\/+$/, "") || "/"
const app = (
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

if (root.dataset.prerenderPath === pathname) {
  ReactDOM.hydrateRoot(root, app)
} else {
  // Vite dev and fallback pages do not contain matching server HTML.
  ReactDOM.createRoot(root).render(app)
}
