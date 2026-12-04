import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {

    // Retrieve our existing registration function
    // from the shared authentication context.
    const { register } = useAuth();

    // Allow navigation through JavaScript.
    const navigate = useNavigate();

    // Local state for controlled form inputs.
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Track the registration request and error feedback.
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Handle registration form submission.
    const handleRegister = async (event) => {

        event.preventDefault();

        // Clear previous error messages.
        setError('');

        // Validate that both passwords match.
        const passwordsMatch = password === confirmPassword;

        // Early return prevents an unnecessary API request
        // when the passwords do not match.
        if (!passwordsMatch) {
            setError('Passwords do not match');
            return;
        }

        // Validate the minimum password length.
        const validPasswordLength = password.length >= 8;

        if (!validPasswordLength) {
            setError('Password must be at least 8 characters');
            return;
        }

        // Begin loading after client-side validation passes.
        setLoading(true);

        try {

            // Send registration information to the backend
            // through our existing AuthContext function.
            await register(username, email, password);

            // Navigate to login after successful registration.
            navigate('/login', { replace: true });

        } catch (error) {

            // Display errors returned during registration.
            setError(error.message);

        } finally {

            // Reset loading regardless of the request outcome.
            setLoading(false);
        }
    };

       // Render the registration form and submission feedback.
       // Very similar structure to Login.jsx
    return (
        <section className="register-page">
            <h1>Create Account</h1>

            <p>Join the independent music and creative community.</p>

            {/* Execute handleRegister when the form is submitted. */}
            <form onSubmit={handleRegister}>

                <label htmlFor="username">Username</label>

                <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                    autoComplete="username"
                    required
                />

                <label htmlFor="email">Email</label>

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
                    autoComplete="new-password"
                    required
                />

                <label htmlFor="confirmPassword">
                    Confirm Password
                </label>

                <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    autoComplete="new-password"
                    required
                />

                {/* Display validation or registration errors. */}
                {error && (
                    <p className="error-message" role="alert">
                        {error}
                    </p>
                )}

                {/* Prevent repeated submissions while loading. */}
                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? 'Creating account...' : 'Create Account'}
                </button>

            </form>

            <p>
                Already have an account?{' '}
                <Link to="/login">Sign In</Link>
            </p>
        </section>
    );
}