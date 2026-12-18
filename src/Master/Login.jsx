import { useState } from "react";
import API_URL from "../api";
import { useNavigate } from "react-router-dom";
import "../../src/Master/Login.css";
import tealLogo from "../Images/download.png";

const icons = {
    user: "M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-5 0-9 2.5-9 6v2h18v-2c0-3.500-4-6-9-6Z",
    lock: "M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10h2Zm3 0h6V7a3 3 0 0 0-6 0v3Z",
    addUser: "M9 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.500 0-8 2.500-8 6v2h16v-2c0-3.500-3.500-6-8-6Zm10-6h-2v3h-3v2h3v3h2v-3h3v-2h-3V8Z",
    login: "M11 3h9v18h-9v-2h7V5h-7V3Zm-1 4 5 5-5 5-1.400-1.400L11.200 13H3v-2h8.200L8.600 8.400 10 7Z",
    eye: "M12 5c5 0 9 4 10 7-1 3-5 7-10 7S3 15 2 12c1-3 5-7 10-7Zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z",
    eyeOff: "M3.400 2 22 20.600 20.600 22l-3.500-3.500A11 11 0 0 1 12 19c-5 0-9-4-10-7a13 13 0 0 1 4-5.200L2 3.400 3.400 2ZM12 5c5 0 9 4 10 7a12 12 0 0 1-2.600 4L9.500 6.100A11 11 0 0 1 12 5Z",
};

const Icon = ({ name }) => (
    <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={icons[name]} />
    </svg>
);

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

   const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
        const response = await fetch(`${API_URL}/Auth/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
        });

        const result = await response.text();
        const data = result ? JSON.parse(result) : {};

        if (!response.ok) {
            setError(data.message || "Invalid username or password");
            return;
        }

        // Store JWT Token
        sessionStorage.setItem("token", data.token);

        // Store Role
        const role = data.role?.toUpperCase();
        sessionStorage.setItem("role", role);

        // Decode JWT to get EmpId
        const tokenPayload = JSON.parse(
            atob(data.token.split(".")[1])
        );

        const empId = tokenPayload.EmpId;

        console.log("Logged-in EmpId:", empId);
        console.log("Logged-in Role:", role);

        // Navigation
        if (role === "ADMIN") {
            navigate("/employee");
        } 
        else {
            navigate("/attendance");
        }
    }
    catch (error) {
        console.log(error);
        setError("Unable to connect to server");
    }
    finally {
        setLoading(false);
    }
};
    return (
        <div className="login-page">
            <div className="login-brand">
                <h2>Smart Attendance</h2>
                <h2 className="highlight">Better Worklife</h2>
                <div className="brand-line"></div>
                <p>Track • Manage • Grow</p>
            </div>

            <div className="login-card">
                <div className="logo-row">
                    <img src="/teal-logo.png" alt="" className="logo" />
                    <div>
                        <h1>TEAL</h1>
                        <p>Attendance Management System</p>
                    </div>
                </div>

                {/* <h3 className="login-heading"><Icon name="user" /> Login</h3> */}
                <p className="welcome-text"></p>

                <form onSubmit={handleLogin}>
                    <div className="field">
                        <Icon name="user" />
                        <input
                            type="text"
                            placeholder="Enter Username"
                            aria-label="Username"
                            autoComplete="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className="field">
                        <Icon name="lock" />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter Password"
                            aria-label="Password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="eye-btn"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <Icon name={showPassword ? "eye" : "eyeOff"} />
                        </button>
                    </div>

                    {error && <div className="login-error" role="alert">{error}</div>}

                    <button type="submit" className="t-btn solid" disabled={loading}>
                        <Icon name="login" /> {loading ? "Logging in..." : "Login"}
                    </button>

                    <div className="or-divider">OR</div>

                    <button type="button" className="t-btn outline" onClick={() => navigate("/register")}>
                        <Icon name="addUser" /> Register
                    </button>
                </form>
            </div>

            {/* <svg className="calendar" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="7" aria-hidden="true">
                <path d="M55 95H12V18h88v38M12 40h88M32 8v18M80 8v18M28 58h56M28 76h28" />
                <circle cx="88" cy="88" r="27" />
                <path d="M88 74v15h12" />
            </svg> */}
            <img src={tealLogo} alt="" className="side-logo"  />
        </div>
    );
}

export default Login;