import { RouterProvider } from "react-router";
import { router } from "./routes";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      {/* MARKER-MAKE-KIT-INVOKED */}
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
