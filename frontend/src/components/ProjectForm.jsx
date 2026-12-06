import { useState } from 'react';

export default function ProjectForm({ onSubmit }) {

    // Store the controlled form input values
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    // Track submission progress and error feedback independently
    // From the project retrieval state in useProjects
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    //Handle tproject form submission
    const handleSubmit = async (event) => {

        // Prevent the broswer's default form submission
        event.preventDefault();

        // Clear previous submission errors
        setError('');

        // Remove unnecessary whitespace from the input values
        const trimmedName = name.trim();
        const trimmedDescription = description.trim();

        // Validate the require project name
        const validName = (trimmedName.length > 0);

        if (!validName) {
            setError('Project name is required.');
            return;
        }

        // Prevent duplicate submissions while the request is pending
        setSubmitting(true);

        try {

            // Execute the function reference received through props
            // Await completion before clearing the form
            await onSubmit(trimmedName, trimmedDescription);

            // Reset the controlled inputs after succesful creation
            setName('');
            setDescription('');

        } catch (submissionError) {

            //Store the propagated exception's message in local state
            setError(submissionError.message);

        } finally {

            // Restore the form's submission state regarldess of outcome
            setSubmitting(false);
        }
    };
    return (
        <form className="project-form" onSubmit={handleSubmit}>

            <h3>Create Project</h3>
            {/* JSX uses quotation marks for literal string values.
            Curly braces evaluate JavaScript expressions, including
            state variables, numbers, booleans and function references. */}
            {/* Controlled PROJECT NAME input */}
            <label htmlFor="project-name">Project Name</label>
            <input
                id="project-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
            />
            {/* textarea is a multiline text input. In React we control 
            it using the same value and onChange pattern as a regular input */}
             <label htmlFor="project-description">Description</label>
            <textarea
                id="project-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                rows={4}
            />
            {/* Display Submission Errors */}
            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            {/* Disable Submission while the API Req is Pending */}
            <button
                type="submit"
                className="primary-button"
                disabled={submitting}
            >
                {submitting ? 'Creating project...' : 'Create Project'}
            </button>

        </form>
    );
}
