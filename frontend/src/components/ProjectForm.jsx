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
}
