import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ApplicationForm from "./ApplicationForm";
import { deleteApplication, getApplicationById, updateApplication } from "../services/jobApplicationService";

function ApplicationDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [application, setApplication] = useState(null);
    const [loadError, setLoadError] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [deleteError, setDeleteError] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const loadApplication = async () => {
            try {
                const response = await getApplicationById(id);
                setApplication(response.data);
            } catch (error) {
                console.error("Error loading application:", error);
                setLoadError(true);
            }
        };

        loadApplication();
    }, [id]);

    if (loadError) {
        return (
            <main className="container">
                <button className="detail-back-button" onClick={() => navigate("/dashboard")}>
                    ← Back to Dashboard
                </button>
                <div className="empty-state" role="alert">
                    <strong>Could not load this application</strong>
                    <p>Please return to the dashboard and try again.</p>
                </div>
            </main>
        );
    }

    if (!application) {
        return <main className="container"><div className="empty-state" role="status">Loading application...</div></main>;
    }

    const handleUpdate = async (updatedApplication) => {
        const response = await updateApplication(id, updatedApplication);
        setApplication(response.data);
        setIsEditing(false);
    };

    const handleDelete = async () => {
        if (!window.confirm("Delete this job application? This cannot be undone.")) {
            return;
        }

        setDeleteError("");
        setIsDeleting(true);
        try {
            await deleteApplication(id);
            navigate("/dashboard", { replace: true });
        } catch (error) {
            console.error("Error deleting application:", error);
            setDeleteError(
                error.response?.data?.detail
                || error.response?.data?.message
                || "Could not delete this application. Please try again."
            );
            setIsDeleting(false);
        }
    };

    return (
        <div className="container">
            <button className="detail-back-button" onClick={() => navigate("/dashboard")}>
                ← Back to Dashboard
            </button>

            {isEditing ? (
                <ApplicationForm
                    initialApplication={application}
                    onSubmit={handleUpdate}
                    onCancel={() => setIsEditing(false)}
                    title="Update Job Application"
                    submitLabel="Save Changes"
                />
            ) : <div className="application-card detail-card">
                <h2>{application.companyName}</h2>

                <p>
                    <strong>Job Title:</strong>{" "}
                    {application.jobTitle}
                </p>

                <p>
                    <strong>Location:</strong>{" "}
                    {application.location}
                </p>

                <p>
                    <strong>Salary:</strong>{" "}
                    ₹{application.salary}
                </p>

                <p>
                    <strong>Application Date:</strong>{" "}
                    {application.applicationDate}
                </p>

                <p>
                    <strong>Status:</strong>{" "}
                    <span className="status">
                        {(application.status || "unknown").toLowerCase().replaceAll("_", " ")}
                    </span>
                </p>

                <p>
                    <strong>Job URL:</strong>{" "}
                    {application.jobUrl
                        ? <a href={application.jobUrl} target="_blank" rel="noreferrer">View job posting</a>
                        : "Not provided"}
                </p>

                <p>
                    <strong>Notes:</strong>{" "}
                    {application.notes || "No notes"}
                </p>

                {deleteError && <p className="form-error" role="alert">{deleteError}</p>}
                <div className="detail-actions">
                    <button className="add-button" type="button" onClick={() => setIsEditing(true)}>
                        Edit Application
                    </button>
                    <button className="delete-button" type="button" onClick={handleDelete} disabled={isDeleting}>
                        {isDeleting ? "Deleting..." : "Delete Application"}
                    </button>
                </div>
            </div>}

        </div>
    );
}

export default ApplicationDetails;