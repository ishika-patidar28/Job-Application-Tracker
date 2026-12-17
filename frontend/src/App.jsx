import { Navigate, Outlet, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./context/useAuth";

import ApplicationForm from "./components/ApplicationForm";
import ApplicationList from "./components/ApplicationList";
import ApplicationDetails from "./components/ApplicationDetails";
import AuthPage from "./components/AuthPage";
import DashboardSummary from "./components/DashboardSummary";
import HomePage from "./components/HomePage";

function ProtectedRoute() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();
    return isAuthenticated
        ? <Outlet />
        : <Navigate to="/login" state={{ from: location }} replace />;
}

function Dashboard() {
    const { username, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <div className="app">
            <header className="header dashboard-header">
                <div className="brand-lockup">
                    <div className="brand-mark" aria-hidden="true">JT</div>
                    <div>
                        <p className="header-eyebrow">CAREER DASHBOARD</p>
                        <h1>Job Application Tracker</h1>
                        <p>Track, manage and organize your job applications</p>
                    </div>
                </div>
                <div className="account-actions">
                    <span className="account-label">Signed in as <strong>{username}</strong></span>
                    <button className="logout-button" onClick={handleLogout} type="button">
                        Log out
                    </button>
                </div>
            </header>

            <main className="container">
                <DashboardSummary />
                <ApplicationForm />
                <ApplicationList />
            </main>
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/application/:id" element={<ApplicationDetails />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;