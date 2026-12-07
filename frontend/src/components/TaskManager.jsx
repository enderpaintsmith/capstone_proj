import { useState } from 'react';
import { useTasks } from '../hooks/useTasks';
import TaskForm from './TaskForm';
import TaskCard from './TaskCard';

export default function TaskManager({ projectId }) {

    // Retrieve and manage tasks associated with the selected project.
    const { tasks, loading, error, createTask, updateTask, deleteTask } = useTasks(projectId);

    // Manage task editing and deletion state
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [deletingTaskId, setDeletingTaskId] = useState(null);
    const [deleteError, setDeleteError] = useState('');

    // Retrieve the individual task selected for editing
    const editingTask = tasks.find((task) => {
        return task._id === editingTaskId;
    });

    const deletionPending = (deletingTaskId !== null);

    // Update the selected task using the reusable TaskForm
    const handleEditTask = async (title, description, status) => {

        const taskData = {
            title,
            description,
            status
        };

        // Wait for successful submission before closing the editing form
        await updateTask(editingTaskId, taskData);

        setEditingTaskId(null);
    };

    // Delete the selected task after receiving user confirmation
    const handleDeleteTask = async (taskId) => {

        const confirmed = window.confirm('Delete this task?');

        if (!confirmed) {
            return;
        }

        setDeleteError('');
        setDeletingTaskId(taskId);

        try {
            await deleteTask(taskId);
        } catch (deletionError) {
            setDeleteError(deletionError.message);
        } finally {
            setDeletingTaskId(null);
        }
    };

    // EARLY RETURNS:
    // Prevent the task interface from rendering before retrieval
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

            {/* Display errors associated with task deletion */}
            {deleteError && (
                <p className="error-message" role="alert">
                    {deleteError}
                </p>
            )}

            {/* Reuse TaskForm for editing an existing task.
                Initialize the controlled inputs using the
                values of the selected task. */}
            {editingTask && (
                <div className="task-editing">

                    <TaskForm
                        key={editingTask._id}
                        initialTitle={editingTask.title}
                        initialDescription={editingTask.description}
                        initialStatus={editingTask.status}
                        isEditing={true}
                        onSubmit={handleEditTask}
                    />

                    <button
                        type="button"
                        onClick={() => setEditingTaskId(null)}
                    >
                        Cancel
                    </button>

                </div>
            )}

            {!hasTasks && (
                <p>No tasks yet. Create your first task to get started.</p>
            )}

            <div className="task-list">

                {/* Render each task using its unique MongoDB ID as a key */}
                {tasks.map((task) => (
                    <TaskCard
                        key={task._id}
                        task={task}
                        onEdit={() => setEditingTaskId(task._id)}
                        onDelete={() => handleDeleteTask(task._id)}
                        isDeleting={deletingTaskId === task._id}
                        deletionPending={deletionPending || Boolean(editingTask)}
                    />
                ))}

            </div>

        </section>
    );
}