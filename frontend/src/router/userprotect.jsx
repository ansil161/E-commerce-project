import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/api";

export default function UserProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    api.get("auth/me/")
      .then(() => setIsAuth(true))
      .catch(() => setIsAuth(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;

  return isAuth ? children : <Navigate to="/Login" replace />;
}
