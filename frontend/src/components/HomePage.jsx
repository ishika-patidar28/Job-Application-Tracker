import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const features = [
    {
        number: "01",
        title: "Keep every role in one place",
        description: "Save company details, job links, dates, notes, and salary information together.",
    },
    {
        number: "02",
        title: "See your progress clearly",
        description: "Get a quick overview of applications, interviews, offers, and rejections.",
    },
    {
        number: "03",
        title: "Stay on top of the details",
        description: "Search your applications and update each one as your job search moves forward.",
    },
];

function HomePage() {
    const { isAuthenticated } = useAuth();
    const primaryLink = isAuthenticated ? "/dashboard" : "/register";

    return (
        <div className="landing-page">
            <header className="landing-header">
                <Link className="landing-brand" to="/" aria-label="Job Application Tracker home">
                    <span className="landing-brand-mark" aria-hidden="true">JT</span>
                    <span>Job Application Tracker</span>
                </Link>
                <nav className="landing-nav" aria-label="Main navigation">
                    <a href="#features">Features</a>
                    {isAuthenticated ? (
                        <Link className="landing-nav-cta" to={primaryLink}>Open dashboard</Link>
                    ) : (
                        <>
                            <Link to="/login">Sign in</Link>
                            <Link className="landing-nav-cta" to={primaryLink}>Get started</Link>
                        </>
                    )}
                </nav>
            </header>

            <main>
                <section className="landing-hero">
                    <div className="landing-hero-copy">
                        <p className="landing-eyebrow"><span /> A clearer way to job hunt</p>
                        <h1>Your next opportunity, <span>without the chaos.</span></h1>
                        <p className="landing-intro">
                            Keep every application, interview, and follow-up organized in one calm,
                            easy-to-use workspace.
                        </p>
                        <div className="landing-actions">
                            <Link className="landing-primary-button" to={primaryLink}>
                                {isAuthenticated ? "Go to your dashboard" : "Create your tracker"}
                                <span aria-hidden="true">→</span>
                            </Link>
                            <a className="landing-secondary-link" href="#features">Explore features</a>
                        </div>
                        <p className="landing-note">A simple space to make your next move count.</p>
                    </div>

                    <div className="landing-preview" aria-label="Preview of the application dashboard">
                        <div className="preview-topbar">
                            <div>
                                <span className="preview-overline">YOUR OVERVIEW</span>
                                <h2>Job search snapshot</h2>
                            </div>
                            <span className="preview-menu" aria-hidden="true">•••</span>
                        </div>
                        <div className="preview-stats">
                            <div><span>Applications</span><strong>12</strong></div>
                            <div><span>Interviews</span><strong>04</strong></div>
                            <div><span>Offers</span><strong>02</strong></div>
                        </div>
                        <div className="preview-list">
                            <div className="preview-list-heading">
                                <strong>Recent activity</strong>
                                <span>THIS MONTH</span>
                            </div>
                            <div className="preview-row">
                                <span className="preview-company-mark mark-blue">N</span>
                                <span className="preview-company"><strong>Northstar</strong><small>Product Designer</small></span>
                                <span className="preview-status status-interview">Interview</span>
                            </div>
                            <div className="preview-row">
                                <span className="preview-company-mark mark-violet">S</span>
                                <span className="preview-company"><strong>Studio &amp; Co.</strong><small>UX Researcher</small></span>
                                <span className="preview-status status-applied">Applied</span>
                            </div>
                            <div className="preview-row">
                                <span className="preview-company-mark mark-green">F</span>
                                <span className="preview-company"><strong>Fieldwork</strong><small>Product Designer</small></span>
                                <span className="preview-status status-selected">Offer</span>
                            </div>
                        </div>
                        <span className="preview-decoration" aria-hidden="true" />
                    </div>
                </section>

                <section className="landing-features" id="features" aria-labelledby="features-title">
                    <div className="landing-section-heading">
                        <p className="landing-eyebrow">LESS SPREADSHEETS, MORE MOMENTUM</p>
                        <h2 id="features-title">Everything you need to stay organized</h2>
                        <p>Spend less energy keeping track, and more energy moving forward.</p>
                    </div>
                    <div className="landing-feature-grid">
                        {features.map((feature) => (
                            <article className="landing-feature-card" key={feature.number}>
                                <span>{feature.number}</span>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="landing-bottom-cta">
                    <div>
                        <p className="landing-eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
                        <h2>Make your job search feel more manageable.</h2>
                    </div>
                    <Link className="landing-primary-button" to={primaryLink}>
                        {isAuthenticated ? "Open dashboard" : "Get started"}
                        <span aria-hidden="true">→</span>
                    </Link>
                </section>
            </main>

            <footer className="landing-footer">
                <span>Job Application Tracker</span>
                <span>One step at a time.</span>
            </footer>
        </div>
    );
}

export default HomePage;
