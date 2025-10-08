import Home from "@/pages/Home/Home";

// Toutes ces routes rendent Home ; Home détecte l'alias et scrolle.
const routes = [
  { path: "/", element: Home },
  { path: "/services", element: Home },
  { path: "/equipe", element: Home },
  { path: "/realisations", element: Home },
  { path: "/contact", element: Home },

  // fallback (optionnel) : renvoyer vers Home
  { path: "*", element: Home },
];

export default routes;
