import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

const ProtectedRoute = ({ children }) => {
  const [isAuth, setIsAuth] = useState(null);

      const port = import.meta.env.VITE_PORT || "http://localhost:8000" 

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${port}/user/dashboard`, {
          credentials: "include",
        });

        if (res.status === 200) {
          setIsAuth(true);
        } else {
          setIsAuth(false);
        }
      } catch {
        setIsAuth(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuth === null) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;