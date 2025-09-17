import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-aurora grid place-items-center p-6">
      <div className="text-center glass rounded-2xl p-10 max-w-md w-full">
        <h1 className="text-6xl font-bold mb-2 text-neon-cyan">404</h1>
        <p className="text-sm text-muted-foreground mb-6">Oops! Page not found</p>
        <a href="/" className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-neon-cyan text-background hover:opacity-90 transition">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
