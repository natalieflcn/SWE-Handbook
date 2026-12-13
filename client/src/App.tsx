import { RouterProvider } from "react-router";
import AuthProvider from "./features/auth/AuthProvider";
import AppRouter from "./router/AppRouter";
import { Analytics } from "@vercel/analytics/react";

// AuthProvider wraps the router so every route, layout and guard can call useAuth().
function App() {
  return (
    <AuthProvider>
      <Analytics />
      <RouterProvider router={AppRouter} />
    </AuthProvider>
  );
}

export default App;
