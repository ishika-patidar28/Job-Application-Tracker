import { useEffect, useState } from "react";
import { deleteApplication, getApplications } from "../services/jobApplicationService";
import { Link } from "react-router-dom";

function ApplicationList() {
    const [applications, setApplications] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    useEffect(() => {
        const loadApplications = async () => {
            try {
                const response = await getApplications();
                setApplications(response.data);
            } catch (error) {
                console.error("Error loading applications:", error);
                setLoadError(true);
            } finally {
                setIsLoading(false);
            }
        };

        loadApplications();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this job application? This cannot be undone.")) {
            return;
        }

        setDeleteError("");
        setDeletingId(id);
        try {
            await deleteApplication(id);
            setApplications((currentApplications) =>
                currentApplications.filter((application) => application.id !== id)
            );
        } catch (error) {
            console.error("Error deleting application:", error);
            setDeleteError(
                error.response?.data?.detail
                || error.response?.data?.message
                || "Could not delete this application. Please try again."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const filteredApplications = applications.filter((application) => {
        const search = searchText.toLowerCase().trim();

        return (
            (application.companyName || "").toLowerCase().includes(search) ||
            (application.jobTitle || "").toLowerCase().includes(search) ||
            (application.location || "").toLowerCase().includes(search)
        );
    });

    return (
        <div className="application-section">
            <div className="application-section-heading">
                <div>
                    <p className="section-eyebrow">YOUR PIPELINE</p>
                    <h2>My Job Applications</h2>
                </div>
                {!isLoading && !loadError && (
                    <span className="application-count" aria-live="polite">
                        {filteredApplications.length} {filteredApplications.length === 1 ? "role" : "roles"}
                    </span>
                )}
            </div>

            <input
                type="text"
                className="search-input"
                aria-label="Search applications"
                placeholder="Search by company, job title or location..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
            />

            {deleteError && <p className="form-error" role="alert">{deleteError}</p>}

            {isLoading ? (
                <div className="empty-state" role="status">Loading your applications...</div>
            ) : loadError ? (
                <div className="empty-state" role="alert">
                    <strong>Could not load applications</strong>
                    <p>Please refresh the page and try again.</p>
                </div>
            ) : filteredApplications.length === 0 ? (
                <div className="empty-state">
                    <strong>
                        {applications.length === 0
                            ? "No applications yet"
                            : "No matching applications"}
                    </strong>
                    <p>
                        {applications.length === 0
                            ? "Add your first job application using the form above."
                            : "Try searching with a different company, role, or location."}
                    </p>
                </div>
            ) : (
                <div className="application-grid">
                    {filteredApplications.map((application) => (
                        <article
                            className="application-card"
                            key={application.id}
                        >
                            <h3>
                                <Link to={`/application/${application.id}`}>
                                    {application.companyName}
                                </Link>
                            </h3>
                            <p><strong>Job:</strong> {application.jobTitle}</p>
                            <p><strong>Location:</strong> {application.location || "Not specified"}</p>
                            <p>
                                <strong>Status:</strong>{" "}
                                <span className={`status status-${(application.status || "unknown").toLowerCase()}`}>
                                    {(application.status || "unknown").toLowerCase().replaceAll("_", " ")}
                                </span>
                            </p>
                            <p><strong>Date:</strong> {application.applicationDate || "Not specified"}</p>
                            <div className="card-actions">
                                <Link className="details-link" to={`/application/${application.id}`}>
                                    View / Edit
                                </Link>
                                <button
                                    className="delete-button"
                                    type="button"
                                    onClick={() => handleDelete(application.id)}
                                    disabled={deletingId === application.id}
                                >
                                    {deletingId === application.id ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ApplicationList;