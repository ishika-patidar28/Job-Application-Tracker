import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboardService";

const summaryItems = [
    { key: "totalApplications", label: "Total applications" },
    { key: "appliedCount", label: "Applied" },
    { key: "interviewCount", label: "Interviews" },
    { key: "selectedCount", label: "Selected" },
    { key: "rejectedCount", label: "Rejected" },
];

function DashboardSummary() {
    const [summary, setSummary] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [retryCount, setRetryCount] = useState(0);

    useEffect(() => {
        let isCurrent = true;

        const loadSummary = async () => {
            setIsLoading(true);
            setLoadError(false);

            try {
                const response = await getDashboard();
                if (isCurrent) {
                    setSummary(response.data);
                }
            } catch (error) {
                console.error("Error loading dashboard summary:", error);
                if (isCurrent) {
                    setLoadError(true);
                }
            } finally {
                if (isCurrent) {
                    setIsLoading(false);
                }
            }
        };

        loadSummary();
        return () => {
            isCurrent = false;
        };
    }, [retryCount]);

    return (
        <section className="dashboard-summary" aria-labelledby="dashboard-summary-title">
            <div className="dashboard-summary-heading">
                <div>
                    <h2 id="dashboard-summary-title">Your application overview</h2>
                    <p>Progress across your job applications</p>
                </div>
                {loadError && (
                    <button
                        className="summary-retry-button"
                        type="button"
                        onClick={() => setRetryCount((count) => count + 1)}
                    >
                        Try again
                    </button>
                )}
            </div>

            {isLoading ? (
                <div className="empty-state" role="status">Loading your application summary...</div>
            ) : loadError ? (
                <div className="empty-state" role="alert">
                    <strong>Could not load your dashboard</strong>
                    <p>Please try again.</p>
                </div>
            ) : (
                <div className="summary-grid">
                    {summaryItems.map(({ key, label }) => (
                        <article className="summary-card" key={key}>
                            <p>{label}</p>
                            <strong>{summary[key]}</strong>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default DashboardSummary;
