import { useState, useId } from 'react';

export default function ProjectForm({
    onSubmit,
    initialName = '',
    initialDescription = '',
    isEditing = false
}) {

    // STATE INITIALIZATION FROM PROPS:
    // initialName and initialDescription are configurable props
    // received from the parent component through destructuring.
    //
    // If no values are supplied, the default empty strings
    // initialize the form for project creation.
    //
    // If existing project values are supplied, useState initializes
    // the controlled inputs with those values for project editing.
    //
    // IMPORTANT:
    // useState uses these initial values when the component mounts.
    // Subsequent changes to the props do not automatically update
    // the component's existing local state.
    const [name, setName] = useState(initialName);
    const [description, setDescription] = useState(initialDescription);

    // ENGINEERING DECISION:
    // Generate unique HTML IDs for each ProjectForm 
    // This prevents duplicate IDs when creating & editing forms
    // are rendered at the same time, & preserves label accessibility
    const formId = useId();

    // Grab individual input identifiers from the unique form ID
    const nameId = `${formId}-name`;
    const descriptionId = `${formId}-description`;

    // Track submission progress and error feedback independently
    // From the project retrieval state in useProjects
    // STRING INTERPOLATION: insert the formId into a template literal
    // and append a distinct suffix to generate unique input IDs
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');

    // SHARED FORM SUBMISSION HANDLER:
    // Handles validation, asynchronous submission,
    // conditional form resetting and error feedback
    // for both project creation and editing workflows.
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

            // ENGINEERING DECISION:
            // Share one submission handler across both workflows.
            // Use the isEditing prop to conditionally control
            // whether the form resets after successful submission.

            // Reset the controlled inputs after succesful creation
            // Preserve input values when editing an existing project
            if (!isEditing) {
                setName('');
                setDescription('');
            }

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

            <h3>{isEditing ? 'Edit Project' : 'Create Project'}</h3>
            {/* JSX uses quotation marks for literal string values.
            Curly braces evaluate JavaScript expressions, including
            state variables, numbers, booleans and function references. */}
            {/* Controlled PROJECT NAME input */}
            {/* Provides DYNAMIC STRING VALUE implemented w. nameId */}
            <label htmlFor={nameId}>Project Name</label>
            <input
                id={nameId}
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
            />
            {/* textarea is a multiline text input. In React we control 
            it using the same value and onChange pattern as a regular input */}
            <label htmlFor={descriptionId}>Description</label>
            <textarea
                id={descriptionId}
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
                {/* outer ternary evaluates submission progress. 
                The inner evaluate which workflow we're performing. */}
                {submitting
                    ? (isEditing ? 'Saving changes...' : 'Create Project...')
                    : (isEditing ? 'Save Changes' : 'Create Project')
                }

            </button>

        </form>
    );
}
