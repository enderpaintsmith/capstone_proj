import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {

    // Access the login function from our authentication context.
    // This allows us to reuse our existing authentication logic
    // rather than making another API request directly in this component.
    const { login } = useAuth();

    // useNavigate returns a function that allows us to
    // programmatically navigate to another route.
    const navigate = useNavigate();

    // Local state for controlled form inputs.
    // React state stores and manages the values entered by the user.
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Track login request status and errors.
    // Unlike the global loading state in AuthContext,
    // this local loading state tracks the current form submission.
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Define an asynchronous form submission handler.
    // The async keyword allows us to use await inside this function.
    const handleLogin = async (event) => {

        // Prevent the browser's default form submission
        // and page reload so React can handle the request.
        event.preventDefault();

        // Clear previous errors and begin loading.
        // Loading will be used to disable the submit button
        // while the authentication request is processing.
        setError('');
        setLoading(true);

        try {

            // Wait for authentication with the backend.
            // await pauses execution of this function until
            // the Promise returned by login() settles.
            // If authentication fails and login() throws an error,
            // execution moves directly to the catch block.
            await login(email, password);

            // Navigate only after successful authentication.
            // replace: true replaces the login page's history entry
            // instead of adding another entry to browser history.
            navigate('/dashboard', { replace: true });

        } catch (error) {

            // Catch errors thrown during authentication.
            // error.message contains the error's descriptive message.
            // Store this message in local state so React can
            // display it to the user.
            setError(error.message);

        } finally {

            // The finally block executes whether the try block
            // succeeds or an error is caught.
            // This ensures the loading state is reset in either case.
            setLoading(false);
        }
    };

    // Render the login form and submission feedback
    return (
        <section className="login-page">
            <h1>Sign In</h1>

            <p>Sign in to access your artist/professional workspace</p>

            {/* Execute handleLogin when the form is submitted */}
            <form onSubmit={handleLogin}>
                <label htmlFor="email">Email</label>

                {/* Controlled input: state determines the input value.
                onChange updates local state as the user types. */}
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    autoComplete="email"
                    required
                />
                <label htmlFor="password">Password</label>

                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    autoComplete="current-password"
                    required
                />
                {/* {/* Short-circuit evaluation */}
                {error && (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                )}

                {/* Use local loading state to disable the button
                    while the login request is processing
                    
                    The ternary changes the button text
                    depending on the value of loading */}
                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>

            </form>

            <p>
                Don't have an account?{' '}
                <Link to="/register">Create an account</Link>
            </p>
        </section>
    );

}