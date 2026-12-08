
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {

    // Access authentication state and logout function
    const { isAuthenticated, logout } = useAuth();

    return (
        <header className="site-header">

            <div className="masthead">

                {/* Publication information */}
                <div className="masthead-meta">
                    <p>INDEPENDENT CULTURE / VOL. 01</p>
                    <p>NYC / EST. 2026</p>
                </div>

                <NavLink to="/" className="site-title" aria-label="E-ZINE Home">

                    {/* Scalable vector artwork for the E-ZINE masthead */}
                    <svg
                        className="masthead-logo"
                        viewBox="0 0 1000 300"
                        aria-hidden="true"
                    >
                        <g fill="currentColor" transform="rotate(-2 500 130)">

                            <path d="M245 25 H335 V65 H300 V105 H335 V145 H300 V190 H340 V230 H245 Z" />

                            <path d="M335 125 H400 V160 H335 Z" />

                            {/* Connected Z and I with triangular negative space */}
                            <path
                                fillRule="evenodd"
                                d="M390 25 H535 V230 H385 V195 L425 65 H390 Z
                                   M445 190 H480 V75 Z"
                            />

                            <path d="M540 25 H585 L620 120 V25 H665 V230 H620 L585 135 V230 H540 Z" />

                            <path d="M670 25 H760 V65 H725 V105 H760 V145 H725 V190 H765 V230 H670 Z" />

                        </g>

                        {/* Irregular star and hand-drawn underline */}
                        <g fill="var(--accent)">
                            <path d="M885 28 L902 66 L940 48 L918 88 L950 115 L906 109 L887 150 L880 105 L840 98 L875 75 Z" />
                        </g>

                        <g
                            fill="none"
                            stroke="var(--accent)"
                            strokeWidth="8"
                        >
                            <path d="M80 270 Q300 238 500 260 T930 230" />
                            <path d="M140 285 L820 258" />
                        </g>
                    </svg>

                </NavLink>

                <p className="tagline">
                    MUSIC. ART. PEOPLE. INDEPENDENT BY DESIGN.
                </p>
            </div>

            <nav className="navigation">
                <NavLink to="/" end>Discover</NavLink>
                {/* Navigate directly to editorial sections on the homepage */}
                <a href="/#artists">Artists</a>
                <a href="/#industry">Industry</a>
                <a href="/#culture">Culture</a>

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
