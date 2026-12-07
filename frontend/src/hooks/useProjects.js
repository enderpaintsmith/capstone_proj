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

    // Create a new project for the authenticated user.
    const createProject = async (name, description) => {

        // Prepare the request body separately for readability.
        const projectData = {
            name,
            description
        };

        // Send an authenticated POST request to create
        // a new project in the database.
        const newProject = await apiRequest(
            '/api/projects',
            'POST',
            projectData,
            token
        );

        // Functional state update:
        // React supplies the latest previous state to the updater function.
        // This avoids relying on a potentially outdated state value.

        // Immutability:
        // The spread operator copies the existing array elements
        // into a new array without mutating the original array.

        // Append the new project to the existing collection.
        // This updates the interface without another GET request.
        setProjects((previousProjects) => [
            ...previousProjects,
            newProject
        ]);

        // Return the newly created database document.
        return newProject;
    };

    // Update an existing project belonging to the athenticated user
    const updateProject = async (projectId, name, description) => {

        //Prepare the updated project data
        const projectData = {
            name,
            description
        };

        //Create the endpoint using the project's unique ID
        const endpoint = `/api/projects/${projectId}`;

        // Send an authenticated PUT request to update the database
        const updatedProject = await apiRequest(
            endpoint,
            'PUT',
            projectData,
            token
        );

        // ENGINEERING DECISION:
        // Use map() to replace a specific project without mutating
        // the original state array or changing unrelated projects.
        //
        // Use an explicit conditional and named variables instead
        // of a nested ternary for readability and maintainability.
        //
        // Use the updated document returned by the backend rather
        // than manually reconstructing the project on the frontend.
        // This keeps local state consistent with the server response
        // without requiring an additional GET request.
        setProjects((previousProjects) => {

            // map() creates a new array without mutating the original
            const updatedProjects = previousProjects.map((project) => {

                // Identify the project that needs to be replaced
                const isMatchingProject = (project._id === projectId);

                //Replace only a matching project with the updated version.
                // If the IDs match, return the updated object from the backend. 
                // Otherwise, return the existing object unchanged.
                if (isMatchingProject) {
                    return updatedProject;
                }
                
                // Preserve all other existing projects
                return project;
            });

            // Supply the new array to React as the updated state
            return updatedProjects;
        });

        return updatedProject;
    };

    // Delete a project using its unique DB identifier.
    const deleteProject = async (projectId) => {

        const endpoint = `/api/projects/${projectId}`;

        // Send an authenticated DELETE request.
        await apiRequest(endpoint, 'DELETE', null, token);

        // ENGINEERING DECISION:
        // Use filter() to remove the deleted project from local state
        // without mutating the original array or requiring another GET.
        setProjects((previousProjects) => {
            const remainingProjects = previousProjects.filter((project) => {
                return project._id !== projectId;
            });

            return remainingProjects;
        });
    };

    // Error handling is delegated to the form component.
    // This separates project retrieval errors from submission errors
    // and allows the form to manage its own loading and error states.

    // Return state values and a function reference.
    // Returning createProject without parentheses makes the function
    // available to other components without executing it immediately.
    // The consuming component can invoke it when the user submits a form.
    return {
        projects,
        loading,
        error,
        createProject,
        updateProject,
        deleteProject
    };
}