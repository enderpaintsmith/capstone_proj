import { useParams, Link } from 'react-router-dom';
import { useProject } from '../hooks/useProject';
import TaskManager from '../components/TaskManager';

export default function ProjectDetails() {

    // Retrieve projectId from the dynamic URL
    // Get the identifier
    const { projectId } = useParams();

    // Retrieve individual project state through the custom hook
    // Get the document
    const { project, loading, error } = useProject(projectId);

    return (
        <section className="project-details-page">

            <Link to="/dashboard">Back to Workspace</Link>

            {/* Display feedback while retrieving the project */}
            {loading && <p>Loading project...</p>}

            {/* Display retrieval errors */}
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {/* Display project information after successful retrieval */}
            {!loading && !error && project && (
                <div className="project-information">
                    <h1>{project.name}</h1>
                    <p>{project.description}</p>

                    {/* ENGINEERING DECISION:
                    Separate task management from project retrieval.

                    Pass the project's unique MongoDB identifier
                    through props so TaskManager knows which
                    tasks to retrieve.

                    Use the project ID as a React key so the
                    component remounts and initializes fresh
                    state when switching between projects. */}

                    <TaskManager
                        key={project._id}
                        projectId={project._id}
                    />

                </div>
            )}
        </section>
    );
}