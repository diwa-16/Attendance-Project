
import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute({ allowedRoles }) {

    const token = sessionStorage.getItem("token");
    const role = sessionStorage.getItem("role")?.toUpperCase();

    if (!token) {
        return <Navigate to="/" replace />;
    }

    const allowed = allowedRoles?.map(r => r.toUpperCase());

    if (allowed && !allowed.includes(role)) {
        // role-e illana login-ku anuppu, loop aagathu
        const fallback = ["HR", "EMPLOYEE"].includes(role) ? "/attendance" : "/";
        return <Navigate to={fallback} replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;
