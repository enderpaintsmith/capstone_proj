export default function ProjectCard({ project, onEdit }) {

    return (
        <article className="project-card">

            <h3>{project.name}</h3>

            <p>{project.description}</p>
            {/* Invoke the parent's callback when the user clicks Edit */}
            <button
            type="button"
            onClick={onEdit}
            >
                Edit
            </button>
        </article>
    );
}