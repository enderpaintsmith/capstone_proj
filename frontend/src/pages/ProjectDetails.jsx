import { useParams, Link } from 'react-router-dom';
import { useProject } from '../hooks/useProject';

export default function ProjectDetails() {

    // Retrieve projectId by creating a dynamic URL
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
                </div>
            )}
        </section>
    );
}