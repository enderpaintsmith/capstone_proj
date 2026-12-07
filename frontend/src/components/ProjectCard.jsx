import { Link } from 'react-router-dom';
export default function ProjectCard({ project, onEdit, onDelete, isDeleting, deletionPending }) {

    return (
        <article className="project-card">

            <h3>{project.name}</h3>

            <p>{project.description}</p>
            {/* Construct a dynamic URL using the project's unique ID */}
            <Link to={`/dashboard/projects/${project._id}`}>
                View Project
            </Link>
            {/* Invoke the parent's callback when the user clicks Edit */}
            <button
                type="button"
                onClick={onEdit}
                disabled={deletionPending}
            >
                Edit
            </button>
            {/* Invoke the parent (dashboard) deletion callback. 
                disabled prevents additional deletion or editing actions 
                through project card buttons while deletion is processing */}
            <button
                type="button"
                onClick={onDelete}
                disabled={deletionPending}
            >
                {isDeleting ? 'Deleting...' : 'Delete'}
            </button>
        </article>
    );
}