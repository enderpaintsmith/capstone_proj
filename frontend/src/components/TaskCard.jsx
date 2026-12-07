export default function TaskCard({
    task,
    onEdit,
    onDelete,
    isDeleting,
    deletionPending
}) {

    return (
        <article className="task-card">

            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>

            <div className="task-actions">

                {/* Trigger editing functionality through a callback prop */}
                <button
                    type="button"
                    onClick={onEdit}
                    disabled={deletionPending}
                >
                    Edit
                </button>

                {/* Prevent overlapping deletion requests */}
                <button
                    type="button"
                    onClick={onDelete}
                    disabled={deletionPending}
                >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                </button>

            </div>

        </article>
    );
}