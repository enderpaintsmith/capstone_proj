import { useParams, Link } from 'react-router-dom';

export default function ProjectDetails() {

    // Retrieve projectId by creating a dynamic URL
    const { projectId } = useParams();

    return (
        <section className="project-details-page">

            <Link to="/dashboard">Back to Workspace</Link>

            <h1>Project Details</h1>

            {/* Use dynamic projectId */}
            <p>Project ID: {projectId}</p>

        </section>
    );
}