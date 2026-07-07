import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Wraps any page that should only be visible to logged-in users.
// Usage: <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    // avoid a flash-redirect to /login while we're still checking localStorage
    return (
      <div className="min-h-screen flex items-center justify-center text-ink-muted">
        Loading...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default PrivateRoute;
