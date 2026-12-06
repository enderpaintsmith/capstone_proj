export default function ProjectCard({ project }) {

    return (
        <article className="project-card">

            <h3>{project.name}</h3>

            <p>{project.description}</p>

        </article>
    );
}