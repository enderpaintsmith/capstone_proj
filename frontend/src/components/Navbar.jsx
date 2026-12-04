import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {

    // Access authentication state and logout function
    const { isAuthenticated, logout } = useAuth();

    return (
        <header className="site-header">

            <div className="masthead">
                <p>INDEPENDENT CULTURE / VOL. 01</p>

                <NavLink to="/" className="site-title">
                    E-ZINE
                </NavLink>

                <p className="tagline">
                    MUSIC. ART. COMMUNITY. COLLAB. INDEPENDENT BY DESIGN.
                </p>
            </div>

            <nav className="navigation">
                <NavLink to="/" end>Discover</NavLink>
                <NavLink to="/artists">Artists</NavLink>
                <NavLink to="/industry">Industry</NavLink>
                <NavLink to="/culture">Culture</NavLink>

                {/* Render navigation based on authentication state */}

                {/* Ternary operator: condition ? trueValue : falseValue
                    ? begins the expression for a true condition
                    : begins the expression for a false condition
                    Parentheses group multiline JSX expressions */}

                {isAuthenticated ? (
                    <>
                        {/* If authenticated, display Dashboard and Logout */}
                        <NavLink to="/dashboard">Dashboard</NavLink>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    // Otherwise, display the Sign in link
                    <NavLink to="/login">Sign in</NavLink>
                )}
            </nav>
        </header>
    );
}