import { createContext, useState, useContext, useEffect } from 'react';
import { apiRequest } from '../utils/api';

// Create the authentication context
// Undefined means there's no default value
// Allows you to catch mistakenly using the context 
// in a component that isn't inside the Provider
const AuthContext = createContext(undefined);

//Create the authentication provider component
export function AuthProvider({ children }) {

    // Retrieve the saved JWT when the component initializes
    // Lazy initialization: pass a callback into useState
    // to avoid retrieving the token on every render
    const [token, setToken] = useState(() => {
        return sessionStorage.getItem('ezineToken');
    });

    // sessionStorage preserves the token across page refreshes
    // within the same browser tab's session

    // Store authenticated user information
    const [user, setUser] = useState(null);

    // Track whether authentication is initialized
    // Start with true to prevent premature redirects
    // while verifying an existing session
    const [loading, setLoading] = useState(true);

    // Logged in only if we have BOTH a token and a user.
    // && returns the first falsy operand or the last operand.
    // Boolean() converts the result into true or false.
    // Calculated on every render (not stored in state) so it 
    // can never get out of sync.
    const isAuthenticated = Boolean(token && user);

    // Verify the saved JWT and restore the authenticated user
    useEffect(() => {

        // Prevent outdated API requests from updating state
        // This flag (T/F var.) helps prevent race conditions
        // Each execution of the effect has its own flag
        let cancelled = false;

        // Async function for retrieving authenticated user information
        // Define the async function inside useEffect because
        // the effect callback itself should not return a Promise
        const restoreUser = async () => {

            // Guard clause: no token means no session to restore
            if (!token) {
                setUser(null);
                setLoading(false);
                return;
            }

            try {
                // Send the saved JWT to our protected user endpoint
                // The backend verifies the token before returning
                // the associated user's information
                const data = await apiRequest(
                    '/api/users/me',
                    'GET',
                    null,
                    token
                );

                // Only update the state if the request is still relevant
                // Ignore the response if the effect has been cleaned up
                if (!cancelled) {
                    setUser(data.user);
                }

            } catch (error) {

                //Clear authentication if session restoration fails
                // Remove the persisted token and reset React state
                if (!cancelled) {
                    sessionStorage.removeItem('ezineToken');
                    setToken(null);
                    setUser(null);
                }

            } finally {

                //Finish initialization whether the request succeeds
                // or fails, if/only if the effect is still active
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        // Execute the async function
        restoreUser();

        //Cleanup function: Prevent outdated requests 
        //from updating authentication state
        // React runs cleanup before the effect runs again
        // and when the component unmounts
        // This ignores outdated responses rather than
        // cancelling the actual HTTP request
        return () => {
            cancelled = true;
        };

        // Dependency array: rerun the effect whenever token changes
    }, [token]);

    //Authenticate the user through our backend
    // No try catch because Our apiRequest() function 
    // already throws an error when a request fails. 
    // That error propagates to whichever component calls login()
    const login = async (email, password) => {

        // Create the request body using the object property shorthand
        const credentials = {
            email,
            password
        };

        // Send the user's credentials to our login endpoint
        const data = await apiRequest(
            '/api/users/login',
            'POST',
            credentials
        );

        // Persist the JWT for the current browser session
        sessionStorage.setItem('ezineToken', data.token);

        // Synchronize React state with the authenticated session
        setToken(data.token);
        setUser(data.user);

        // Return the authenticated user's info
        return data.user;
    };
    // Register a new user through our backend
    const register = async (username, email, password) => {
        // Construct the request body using property shorthand
        const credentials = {
            username,
            email,
            password
        };

        // Send the registration data to our backend
        const data = await apiRequest(
            '/api/users/register',
            'POST',
            credentials
        );

        // Return the newly regisgterd user's info
        return data.user;
    };

    // End the user's authenticated session
    // No API request is necessary because our backend uses
    // stateless JWT authentication.
    // The server does not maintain an active user session.
    // Logout is handled on the client by removing the JWT
    // and resetting the authentication state.
    // The original JWT remains valid until its expiration.
    const logout = () => {
        // Remove the persisted JWT from browser storage
        sessionStorage.removeItem('ezineToken');

        // Reset the authentication state
        setToken(null);
        setUser(null);
    };
    // Define the values shared through our authentication context
    const contextValue = {
        user,
        token,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
    };

    // Provide authentication state and functions to the child components
    return (
        // createContext returns a context object with a Provider
        // that makes shared values accessible to child components
        <AuthContext.Provider value={contextValue}>
            {children}
        </AuthContext.Provider>
    );
}

// Custom hook for accessing authentication context
export function useAuth() {
    const context = useContext(AuthContext);

    // Prevent components from accessing authentication
    // outside of the AuthProvider
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }

    return context;
}