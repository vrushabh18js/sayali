import { useAuth } from "@/context/AuthContext";
import { Navigate } from "react-router-dom";
import LoginPage from "./LoginPage";

const Index = () => {
  const { isLoggedIn } = useAuth();
  if (isLoggedIn) return <Navigate to="/dashboard" replace />;
  return <LoginPage />;
};

export default Index;
