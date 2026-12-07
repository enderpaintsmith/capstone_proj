import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../utils/api';

// Retrieve an individual project using its unique identifier
export function useProject(projectId) {

    const { token } = useAuth();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Synchronize individual project state with the backend
    useEffect(() => {
        let cancelled = false;

        const fetchProject = async () => {

            if (!token || !projectId) {
                setProject(null);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');
            setProject(null);

            try {
                const endpoint = `/api/projects/${projectId}`;

                const data = await apiRequest(endpoint, 'GET', null, token);

                if (!cancelled) {
                    setProject(data);
                }
            } catch (retrievalError) {

                if (!cancelled) {
                    setError(retrievalError.message);
                }
            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        fetchProject();

        //Prevent outdated requests from updating state
        return () => {
            cancelled = true;
        };
    }, [token, projectId]);
    return {
        project,
        loading,
        error
    };
}