
import { Link } from 'react-router-dom';

// Import static image assets (Vite resolves the image URLs)
import staticYouth from '../assets/static-youth.jpg';
import upcomingShows from '../assets/upcoming-shows.jpg';
import artistMerch from '../assets/artist-merch.jpg';
import newReleases from '../assets/new-releases.jpg';
import printCulture from '../assets/print-culture.jpg';
import './Home.css';

// MODULE SCOPE:
// Declare static data outside the component function.
// So the arrays do not need to be recreated on every render.

// Editorial content for the HomePage
// Array of objects containing related properties for each feature
const features = [
    {
        title: 'Upcoming Shows',
        description: 'Flyers, local bands and independent venues.',
        image: upcomingShows
    },
    {
        title: 'Artist Merch',
        description: 'Independent designs and handmade goods.',
        image: artistMerch
    },
    {
        title: 'New Releases',
        description: 'Records, tapes, and demos',
        image: newReleases
    },
    {
        title: 'Print & Culture',
        description: 'Zines, artwork, and ideas.',
        image: printCulture
    }
];

//Independent Industry Professionals
// Static array of objects using Unicode characters as icons.
const professionals = [
    {
        title: 'Photographers',
        description: 'Document the scene.',
        icon: '◎'
    },
    {
        title: 'Writers & Press',
        description: 'Tell the stories.',
        icon: '✎'
    },
    {
        title: 'Live Sound',
        description: 'Bring the music to life.',
        icon: '≋'
    },
    {
        title: 'Studio Engineers',
        description: 'Capture the sound.',
        icon: '☷'
    }
];

// Presentational component containing static editorial content.
// Establish the public-facing identity of E-ZINE and introduce
// visitors to the independent creative community.
// No API requests, database retrieval or state management required.

function Home() {
    return (
        <section className="editorial-home">

            {/* ========================================
                FEATURED ARTIST SECTION
                ======================================== */}

            {/* Showcase an independent artist through a simulated
                promotional placement and encourage user registration. */}

            {/* Featured artist and simulated promo placement */}
            {/* STATIC: Hardcoded editorial content and imported image */}
            <section id="artists" className="featured-artist">
                <div className="featured-copy">
                    <p className="feature-label">
                        * FEATURED / PROMOTIONAL DEMO
                    </p>
                    <h1>Static Youth</h1>
                    <p>
                        New sounds. No major labels.
                        Straight out of the underground.
                    </p>

                    {/* Client-side navigation without a full page reload */}
                    <Link to="/register" className="feature-link">
                        Promote Your Work
                    </Link>
                </div>
                <img
                    src={staticYouth}
                    alt="Static Youth, fictional band promo materials"
                />
            </section>

            {/* ========================================
                EDITORIAL CONTENT SECTION
                ======================================== */}

            {/* Showcase upcoming shows, artist merchandise,
                new releases and independent print culture. */}

            {/* Render editorial content from the features array */}
            <section id="culture" className="editorial-section">

                {/* STATIC: Editorial content written directly into JSX
                rather than retrieved from an array or database. */}
                <div className="section-heading">
                    <h2>Off the Press</h2>
                    <span>Support the DIY!</span>
                </div>

                {/* DATA-DRIVEN RENDERING:
                    Use map to transform each object into a JSX element.
                    Reuse the same markup for every feature.
                    Use the unique title as the React key. */}
                <div className="editorial-grid">
                    {features.map((feature) => (
                        <article
                            key={feature.title}
                            className="editorial-card"
                        >
                            {/* Defer loading images until needed */}
                            <img
                                src={feature.image}
                                alt={feature.title}
                                loading="lazy"
                            />
                            <div className="editorial-card-copy">
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* ========================================
                INDUSTRY PROFESSIONALS SECTION
                ======================================== */}

            {/* Highlight creative and technical professionals
                who support independent artists and musicians. */}

            {/* Industry Professionals */}
            <section id="industry" className="editorial-section">

                {/* STATIC: Section heading and description */}
                <h2>The People Behind It All.</h2>
                <p>Just Because it's Independent&mdash;Doesn't Mean it Happens Alone.</p>

                {/* DATA-DRIVEN RENDERING:
                    Iterate over the static professionals array. */}
                <div className="professional-grid">
                    {professionals.map((professional) => (
                        <article
                            key={professional.title}
                            className="professional-card"
                        >
                            {/* Decorative Unicode character.
                                Hide from assistive technologies. */}
                            <span
                                className="professional-icon"
                                aria-hidden="true"
                            >
                                {professional.icon}
                            </span>

                            <div>
                                <h3>{professional.title}</h3>
                                <p>{professional.description}</p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* ========================================
                COMMUNITY CALL TO ACTION
                ======================================== */}

            {/* Introduce the purpose of the E-ZINE community
                and encourage visitors to create an account. */}

            {/* Community Call to Action */}
            {/* STATIC: Promotional text and registration link */}
            <section className="community-banner">
                <h2>
                    Do It Yourself.
                    <br />
                    Not By Yourself.
                </h2>
                <p>
                    Promote your work. Find your people.
                    Create something.
                </p>
                <Link to="/register" className="community-button">
                    Join the E-Zine Community →
                </Link>
            </section>

            {/* ========================================
                PUBLICATION FOOTER
                ======================================== */}

            {/* Display copyright information and publication branding. */}

            {/* STATIC: Publication and copyright information */}
            <footer className="editorial-footer">
                <span>© 2026 E-ZINE</span>
                <span>Made for the Independent.</span>
            </footer>

        </section>
    );
}

export default Home;
