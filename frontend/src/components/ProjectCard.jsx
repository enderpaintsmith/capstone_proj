export default function ProjectCard({ project, onEdit, onDelete, isDeleting, deletionPending }) {

    return (
        <article className="project-card">

            <h3>{project.name}</h3>

            <p>{project.description}</p>
            {/* Invoke the parent's callback when the user clicks Edit */}
            <button
                type="button"
                onClick={onEdit}
                disabled={deletionPending}
            >
                Edit
            </button>
            {/* Invoke the parent (dashboard) deletion callback */}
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