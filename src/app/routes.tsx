import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { SplashScreen } from "./pages/SplashScreen";
import { LoginPage } from "./pages/LoginPage";
import { CreateAccountPage } from "./pages/CreateAccountPage";
import { HomePage } from "./pages/HomePage";
import { BrowsePage } from "./pages/BrowsePage";
import { ItemDetailsPage } from "./pages/ItemDetailsPage";
import { RequestBoardPage } from "./pages/RequestBoardPage";
import { NearbyMapPage } from "./pages/NearbyMapPage";
import { ProfilePage } from "./pages/ProfilePage";
import { UploadItemPage } from "./pages/UploadItemPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <SplashScreen />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <CreateAccountPage />,
  },
  {
    path: "/app",
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "browse", element: <BrowsePage /> },
      { path: "item/:id", element: <ItemDetailsPage /> },
      { path: "requests", element: <RequestBoardPage /> },
      { path: "nearby", element: <NearbyMapPage /> },
      { path: "profile", element: <ProfilePage /> },
      { path: "upload", element: <UploadItemPage /> },
    ],
  },
]);
