import { useAuth } from '../context/AuthContext';
import { useProjects } from '../hooks/useProjects';
import ProjectCard from '../components/ProjectCard';
import ProjectForm from '../components/ProjectForm';

export default function Dashboard() {

    // Retrieve shared authentication state
    const { user } = useAuth();

    // Retrieve independent project MGMT state
    const { projects, loading, error, createProject } = useProjects();

    // Determine whether project retrieval completed successfully.
    const retrievalComplete = (!loading && !error);

    // Determine whether the user has any projects.
    const hasProjects = (projects.length > 0);

    // Determine which project content should be displayed.
    const showEmptyState = (retrievalComplete && !hasProjects);
    const showProjects = (retrievalComplete && hasProjects);

    return (
        <section className="dashboard-page">

            <h1>Workspace</h1>

            <p>Welcome, {user.username}.</p>

            <h2>Your Projects</h2>

            {/* Display feedback while retrieving projects */}
            {loading && <p>Loading projects...</p>}

            {/* Display any error returned by the custom hook */}
            {error && (
                <p className="error-message" role="alert">
                    {error}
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

            {/* Display feedback when the user has no projects */}
            {showEmptyState && (
                <p>You haven't created any projects yet.</p>
            )}

            {/* Render the user's existing projects */}
            {showProjects && (
                <div className="projects-list">

                    {projects.map((project) => (
                        <ProjectCard key={project._id} project={project} />
                    ))}

                </div>
            )}

        </section>
    );
}