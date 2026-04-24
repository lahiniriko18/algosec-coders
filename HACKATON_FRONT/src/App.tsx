// import React from "react";
// import Login from "./pages/Authentification/Login";
// import NotFound from "./pages/Errors/NotFound";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Routes from "./routes/routes";

const router = createBrowserRouter([
  {
    // On utilise le composant Routes de routes.tsx comme Layout principal
    element: <Routes />,
    children: [
      {
        path: "/",
        element: "",
      },
      {
        path: "/sign-up",
        element: "",
      },
      {
        path: "/living-notebook",
        children: [
          {
            path: "dashboard",
            element: "",
          },
          {
            path: "zap",
            element: "",
          },
          {
            path: "periode-enquete",
            element: "",
          },
          {
            path: "fpe",
            element: "",
          },
          {
            path: "fpe/traitement",
            element: "",
          },
          {
            path: "commune",
            element: "",
          },
          {
            path: "personnels",
            element: "",
          },
          {
            path: "etablissement",
            element: "",
          },
          {
            path: "rapport",
            element: "",
          },
          {
            path: "rapport/commune",
            element: "",
          },
        ],
      },
      {
        path: "*",
        element: "",
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
