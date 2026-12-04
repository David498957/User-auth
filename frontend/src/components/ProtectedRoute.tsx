import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
interface ProtectedRouteProps {
  children: React.ReactNode;
}
const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const token = useAuthStore((state) => state.getUserDetails().token);
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <div>{children}</div>;
};

export default ProtectedRoute;
