import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {

    // Access authentication and initialization state
    const { isAuthenticated, loading } = useAuth();

    // Loading guard: wait for session restoration before
    // checking whether the user is authenticated.
    // Prevents premature redirects while the backend
    // is still verifying the saved JWT.
    if (loading) {
        return <p>Loading...</p>;
    }

    // Redirect unauthenticated users to the login page.
    // The replace prop replaces the current browser history
    // entry instead of adding a new one.
    // Prevents the back button from returning to this
    // rejected navigation attempt.
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Render the protected content if authenticated.
    // children represents the content passed into this component.
    // Use React Fragments (<></>) to group JSX without adding
    // unnecessary HTML elements to the DOM.
    return <>{children}</>;
}