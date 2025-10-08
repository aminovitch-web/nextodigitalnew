// src/router/AppRouter.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import routes from "./routes";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, element: Component }, i) => (
          <Route key={i} path={path} element={<Component />} />
        ))}
      </Routes>
    </BrowserRouter>
  );
}
