import { renderToString } from "react-dom/server"
import { StaticRouter } from "react-router-dom/server.js"
import App from "./App.jsx"

export function renderRoute(pathname) {
  return renderToString(
    <StaticRouter location={pathname}>
      <App />
    </StaticRouter>
  )
}
