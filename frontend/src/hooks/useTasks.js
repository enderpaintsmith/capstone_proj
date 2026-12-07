import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../utils/api';

// Manage tasks associated with an individual project
export function useTasks(projectId) {

    const { token } = useAuth();

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    //Retrieve tasks associated with the selected project
    useEffect(() => {
        let cancelled = false;

        const fetchTasks = async () => {

            if (!token || !projectId) {
                setTasks([]);
                setLoading(false);
                return;
            }

            setLoading(true);
            setError('');
            setTasks([]);

            try {
                const endpoint = `/api/projects/${projectId}/tasks`;

                const data = await apiRequest(endpoint, 'GET', null, token);

                if (!cancelled) {
                    setTasks(data);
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

        fetchTasks();

        //Effect Cleanup Function prevents outdated Reqs from updating state
        return () => {
            cancelled = true;
        };

    }, [token, projectId]);

    // Create a task associateed with the project
    const createTask = async (title, description, status) => {

        const endpoint = `/api/projects/${projectId}/tasks`;

        const taskData = {
            title,
            description,
            status
        };

        const newTask = await apiRequest(endpoint, 'POST', taskData, token);

        // Add the new task without mutating existing state
        setTasks((previousTasks) => {
            return [...previousTasks, newTask];
        });

        return newTask;
    };

    return {
        tasks,
        loading,
        error,
        createTask
    };
}