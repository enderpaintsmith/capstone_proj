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

    // Update an existing task associated with the project
    const updateTask = async (taskId, taskData) => {

        // Access the individual task using its unique identifier
        const endpoint = `/api/tasks/${taskId}`;

        const updatedTask = await apiRequest(endpoint, 'PUT', taskData, token);

        // IMMUTABLE STATE UPDATE:
        // Iterate through the existing task collection.
        // Replace the matching task with the updated document
        // returned by the backend.
        // Preserve all unrelated tasks.

        setTasks((previousTasks) => {

            const updatedTasks = previousTasks.map((task) => {

                const isMatchingTask = (task._id === taskId);

                if (isMatchingTask) {
                    return updatedTask;
                }

                return task;
            });

            return updatedTasks;
        });

        return updatedTask;
    };

    // Delete an existing task associated with the project
    const deleteTask = async (taskId) => {

        const endpoint = `/api/tasks/${taskId}`;

        // Wait for successful deletion on the backend
        // before updating the frontend state
        await apiRequest(endpoint, 'DELETE', null, token);

        // IMMUTABLE STATE UPDATE:
        // Filter out the task whose identifier matches taskId.
        // Preserve all remaining tasks without mutating
        // the original array.

        setTasks((previousTasks) => {

            const remainingTasks = previousTasks.filter((task) => {
                return task._id !== taskId;
            });

            return remainingTasks;
        });
    };

    return {
        tasks,
        loading,
        error,
        createTask,
        updateTask,
        deleteTask
    };
}