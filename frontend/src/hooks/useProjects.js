import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../utils/api';

export function useProjects() {

    // Retrieve the authenticated user's token.
    const { token } = useAuth();

    // Store the projects retrieved from the database.
    const [projects, setProjects] = useState([]);

    // Track request progress and error feedback.
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Retrieve projects when the authentication token changes.
    useEffect(() => {

        // Prevent state updates from outdated requests.
        let cancelled = false;

        const fetchProjects = async () => {

            // Prevent unauthorized API requests.
            if (!token) {
                setProjects([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');

            try {

                // Retrieve the authenticated user's projects.
                const data = await apiRequest(
                    '/api/projects',
                    'GET',
                    null,
                    token
                );

                // Update projects if the effect is still active.
                if (!cancelled) {
                    setProjects(data);
                }

            } catch (requestError) {

                // Store the request's error message in React state
                // if the effect is still active.
                if (!cancelled) {
                    setError(requestError.message);
                }

            } finally {

                // Stop loading if the effect is still active.
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchProjects();

        // Cleanup when the component unmounts
        // or the dependency changes.
        return () => {
            cancelled = true;
        };

    }, [token]);

    return {
        projects,
        loading,
        error
    };
}