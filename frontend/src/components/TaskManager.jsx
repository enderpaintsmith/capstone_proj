import { useTasks } from '../hooks/useTasks';
import TaskForm from './TaskForm';

export default function TaskManager({ projectId }) {

    // Retrieve and manage tasks associated with selected project.
    const { tasks, loading, error, createTask } = useTasks(projectId);

    // EARLY RETURNS:
    // Prevent  task interface from rendering before retrieval
    // is complete or if the API request fails.
    if (loading) {
        return <p>Loading tasks...</p>;
    }

    if (error) {
        return <p className="error-message" role="alert">{error}</p>;
    }

    const hasTasks = (tasks.length > 0);

    return (
        <section className="task-manager">

            <h2>Project Tasks</h2>

            {/* Pass task creation functionality through a callback prop */}
            <TaskForm onSubmit={createTask} />

            {!hasTasks && (
                <p>No tasks yet. Create your first task to get started.</p>
            )}

            <div className="task-list">

                {/* Render each task using its unique MongoDB ID as a key */}
                {tasks.map((task) => (
                    <article className="task-card" key={task._id}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <p>Status: {task.status}</p>
                    </article>
                ))}

            </div>

        </section>
    );
}