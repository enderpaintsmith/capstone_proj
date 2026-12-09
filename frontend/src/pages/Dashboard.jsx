import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProjects } from '../hooks/useProjects';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';

export default function Dashboard() {

    // Retrieve shared authentication state
    const { user } = useAuth();

    // Retrieve independent project MGMT state
    const { projects, loading, error, createProject, updateProject, deleteProject } = useProjects();

    //Track which project is currently selected for editing
    // null means no project is being edited
    const [editingProjectId, setEditingProjectId] = useState(null);

    // Track deletion progress and errors independently.
    const [deletingProjectId, setDeletingProjectId] = useState(null);
    const [deleteError, setDeleteError] = useState('');

    // .find() method returns the first array element that satisfies a condition
    // or undefined if no match exists.
    const editingProject = projects.find((project) => {
        return project._id === editingProjectId;
    });


    // Determine whether project retrieval completed successfully.
    const retrievalComplete = (!loading && !error);

    // Determine whether the user has any projects.
    const hasProjects = (projects.length > 0);

    // Determine which project content should be displayed.
    const showEmptyState = (retrievalComplete && !hasProjects);
    const showProjects = (retrievalComplete && hasProjects);

    //If updateProject throws an error, execution stops before setEditingProjectId(null)
    // ProjectForm catches the error and the editing form remains open.
    // This is so users don't lose their changes when a request fails.
    // Submit changes to the selected project through useProjects
    const handleEditProject = async (name, description) => {
        await updateProject(editingProjectId, name, description);


        // Exit editing mode after a successful update
        setEditingProjectId(null);
    };

    // Handle project deletion and provide independent error feedback
    const handleDeleteProject = async (projectId) => {

        // Confirm the destructive action before sending a request
        const confirmed = window.confirm(
            'Delete this project and all associated tasks?'
        );

        if (!confirmed) {
            return;
        }

        setDeleteError('');
        setDeletingProjectId(projectId);

        try {
            await deleteProject(projectId);

            //Close the editing form if its project was deleted
            setEditingProjectId((currentId) => {
                return currentId === projectId ? null : currentId;
            });
        } catch (deletionError) {
            setDeleteError(deletionError.message);
        } finally {
            setDeletingProjectId(null);
        }
    };

    return (
        <section className="dashboard-page">

            <h1>Workspace</h1>

            <p>Welcome, {user.username}.</p>

            <h2>Your Projects</h2>

            {/* Display feedback while retrieving projects */}
            {loading && <p>Loading projects...</p>}

            {/* Display project retrieval errors */}
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {/* Display project deletion errors */}
            {deleteError && (
                <p className="error-message" role="alert">
                    {deleteError}
                </p>
            )}
            {/* ENGINEERING DECISION:
                Reuse the derived retrievalComplete boolean instead
                of introducing unnecessary state.

                Render ProjectForm only after successful retrieval
                to prevent a potential race condition between
                project retrieval and creation.

                Pass createProject as a callback prop so the form
                remains independent of API communication and
                updates the same project state used by Dashboard. */}
            {retrievalComplete && (
                <ProjectForm onSubmit={createProject} />
            )}
            {/* Render the reusable form with selected project's values */}
            {/* key={editingProject._id} ensures React initializes a fresh 
            form instance when the selected project changes. 
            Keeps previous project's input values from carrying over. */}
            {editingProject && (
                <div className="edit-project">
                    <ProjectForm
                        key={editingProject._id}
                        initialName={editingProject.name}
                        initialDescription={editingProject.description}
                        isEditing={true}
                        onSubmit={handleEditProject}
                    />
                    <button
                        type="button"
                        onClick={() => setEditingProjectId(null)}
                    >
                        Cancel
                    </button>
                </div>
            )}
            {/* Display feedback when the user has no projects */}
            {showEmptyState && (
                <p>You haven't created any projects yet.</p>
            )}

            {/* Render the user's existing projects */}
            {showProjects && (
                <div className="projects-list">

                    {/* CALLBACK PROP:
                     Pass a function from Dashboard to ProjectCard,
                     allowing the child component to trigger a state
                     update in its parent when the user clicks Edit. */}                    {projects.map((project) => (
                        <ProjectCard
                            key={project._id}
                            project={project}
                            onEdit={() => setEditingProjectId(project._id)}
                            onDelete={() => handleDeleteProject(project._id)}
                            isDeleting={deletingProjectId === project._id}
                            deletionPending={deletingProjectId !== null}
                        />
                    ))}

                </div>
            )}

        </section>
    );
}