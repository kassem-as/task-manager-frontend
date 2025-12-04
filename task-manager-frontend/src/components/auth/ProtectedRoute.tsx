// ============================================
// PROTECTED ROUTE COMPONENT
// Schützt Routes vor nicht-eingeloggten Usern
// ============================================

import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

interface ProtectedRoutesProps {
  children: React.ReactNode;
}

export const ProtectedRoute = ({ children }: ProtectedRoutesProps) => {
  const { isAuthenticated, isLoading } = useAuth();

  // Während Auth geladen wird: Loading anzeigen
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Wird geladen...</p>
        </div>
      </div>
    );
  }

  // Wenn nicht eingeloggt: Redirect zu Login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Wenn eingeloggt: Zeige die geschützte Komponente
  return <>{children}</>;
};
