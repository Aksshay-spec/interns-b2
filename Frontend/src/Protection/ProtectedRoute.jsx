import { Navigate, Outlet } from "react-router-dom";
import AuthContext from "@/Context/AuthContext";
import { useContext } from "react";

function ProtectedRoute() {
  const { user } = useContext(AuthContext);

  const token = localStorage.getItem("token") || localStorage.getItem("user");

  if (!user && !token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;