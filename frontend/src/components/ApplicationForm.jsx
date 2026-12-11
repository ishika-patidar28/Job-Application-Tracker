import { useState } from "react";
import { createApplication } from "../services/jobApplicationService";

const emptyApplication = {
    companyName: "",
    jobTitle: "",
    location: "",
    salary: "",
    applicationDate: "",
    status: "APPLIED",
    jobUrl: "",
    notes: "",
};

function ApplicationForm({
    initialApplication,
    onSubmit,
    onCancel,
    title = "Add Job Application",
    submitLabel = "+ Add Application",
}) {

    const [application, setApplication] = useState(() => ({
        ...emptyApplication,
        ...initialApplication,
        location: initialApplication?.location ?? "",
        salary: initialApplication?.salary ?? "",
        applicationDate: initialApplication?.applicationDate ?? "",
        jobUrl: initialApplication?.jobUrl ?? "",
        notes: initialApplication?.notes ?? "",
    }));
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e) => {
        setApplication({
            ...application,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");
        setIsSubmitting(true);

        try {
            const payload = {
                ...application,
                salary: application.salary === "" ? null : Number(application.salary),
            };
            if (onSubmit) {
                await onSubmit(payload);
            } else {
                await createApplication(payload);
                window.location.reload();
            }

        } catch (error) {
            console.error("Error saving application:", error);
            setErrorMessage(
                error.response?.data?.detail
                || error.response?.data?.message
                || "Could not save this application. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="form-card">

            <h2>{title}</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-grid">

                    <div className="form-group">
                        <label>Company Name</label>
                        <input
                            type="text"
                            name="companyName"
                            placeholder="e.g. TCS"
                            value={application.companyName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Job Title</label>
                        <input
                            type="text"
                            name="jobTitle"
                            placeholder="e.g. Java Developer"
                            value={application.jobTitle}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Location</label>
                        <input
                            type="text"
                            name="location"
                            placeholder="e.g. Indore"
                            value={application.location}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Salary</label>
                        <input
                            type="number"
                            name="salary"
                            placeholder="e.g. 700000"
                            value={application.salary}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Application Date</label>
                        <input
                            type="date"
                            name="applicationDate"
                            value={application.applicationDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <select
                            name="status"
                            value={application.status}
                            onChange={handleChange}
                        >
                            <option value="APPLIED">Applied</option>
                            <option value="INTERVIEW">Interview</option>
                            <option value="SELECTED">Selected</option>
                            <option value="REJECTED">Rejected</option>
                        </select>
                    </div>

                    <div className="form-group full-width">
                        <label>Job URL</label>
                        <input
                            type="url"
                            name="jobUrl"
                            placeholder="https://company.com/job"
                            value={application.jobUrl}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>Notes</label>
                        <textarea
                            name="notes"
                            placeholder="Add notes about this application..."
                            value={application.notes}
                            onChange={handleChange}
                        />
                    </div>

                </div>

                {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
                <div className="form-actions">
                    <button className="add-button" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Saving..." : submitLabel}
                    </button>
                    {onCancel && (
                        <button className="cancel-button" type="button" onClick={onCancel} disabled={isSubmitting}>
                            Cancel
                        </button>
                    )}
                </div>

            </form>
        </div>
    );
}

export default ApplicationForm;
