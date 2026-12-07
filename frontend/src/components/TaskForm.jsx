import { useState, useId } from 'react';

export default function TaskForm({
    onSubmit,
    initialTitle = '',
    initialDescription = '',
    initialStatus = 'To Do',
    isEditing = false
}) {

    //Initialize controlled inputs from configurable props
    const [title, setTitle] = useState(initialTitle);
    const [description, setDescription] = useState(initialDescription);
    const [status, setStatus] = useState(initialStatus);

    //generate unique input identifiers for accessibility
    const formId = useId();

    const titleId = `${formId}-title`;
    const descriptionId = `${formId}-description`;
    const statusId = `${formId}-status`;

    // Track submission progress and errors
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Shared submission handler for task creation and editing
    const handleSubmit = async (event) => {

        event.preventDefault();
        setError('');

        const trimmedTitle = title.trim();
        const trimmedDescription = description.trim();

        const validTitle = (trimmedTitle.length > 0);

        if (!validTitle) {
            setError('Task title is required.');
            return;
        }

        setSubmitting(true);

        try {

            await onSubmit(trimmedTitle, trimmedDescription, status);

            //Reset inputs after successful task creation
            if (!isEditing) {
                setTitle('');
                setDescription('');
                setStatus('To Do');
            }
        } catch (submissionError) {

            setError(submissionError.message);

        } finally {

            setSubmitting(false);
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>

            <h3>{isEditing ? 'Edit Task' : 'Create Task'}</h3>

            {/* Controlled TASK TITLE input */}
            <label htmlFor={titleId}>Task Title</label>
            <input
                id={titleId}
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />

            {/* Controlled DESCRIPTION input */}
            <label htmlFor={descriptionId}>Description</label>
            <textarea
                id={descriptionId}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={4}
            />

            {/* Controlled TASK status dropdown */}
            <label htmlFor={statusId}>Status</label>
            <select
                id={statusId}
                value={status}
                onChange={(event) => setStatus(event.target.value)}
            >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
            </select>

            {/* Display submission errors */}
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {/* Disable submission while the REQ is pending */}
            <button
                type="submit"
                className="primary-button"
                disabled={submitting}
            >
                {submitting
                    ? (isEditing ? 'Saving changes...' : 'Creating Task...')
                    : (isEditing ? 'Save Changes' : 'Create Task')
                }
            </button>

        </form>
    );
}