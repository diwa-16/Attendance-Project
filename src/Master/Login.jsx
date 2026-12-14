
import { useState } from "react";
import API_URL from "../api";
import { useNavigate } from "react-router-dom";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(
            `${API_URL}/Auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: username,
                    password: password
                })
            }
        );

        console.log(response);

        // Read response as text
        const result = await response.text();

        console.log("Status:", response.status);
        console.log("Backend Response:", result);

        // Check empty response
        if (!result) {
            setError(`Empty response from API. Status: ${response.status}`);
            return;
        }

        // Convert text into JSON
        let data;

        try {
            data = JSON.parse(result);
        }
        catch {
            data = { message: result };
        }

        if (!response.ok) {
            setError(data.message || "Login Failed");
            return;
        }

        // Store JWT Token
        sessionStorage.setItem("token", data.token);
        

        console.log("JWT Token:", data.token);

        alert("Login Successful!");
        navigate("/employee");

    }
    catch (error) {
        console.log(error);
        setError("Unable to connect to server");
    }
};

    return (
        <>
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-5">

                        <div className="card shadow">
                            <div className="card-body p-4">

                                <h3 className="text-center mb-4">
                                    Login
                                </h3>

                                <form onSubmit={handleLogin}>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            UserName
                                        </label>

                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter Username"
                                            value={username}
                                            onChange={(e) =>
                                                setUsername(e.target.value)
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label">
                                            Password
                                        </label>

                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Enter Password"
                                            value={password}
                                            onChange={(e) =>
                                                setPassword(e.target.value)
                                            }
                                            required
                                        />
                                    </div>

                                    {error && (
                                        <div className="text-danger mb-3">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-100"
                                    >
                                        Login
                                    </button>

                                </form>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default Login;
