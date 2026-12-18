import { Link } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {
    const role = sessionStorage.getItem("role")?.toUpperCase();

    return (
        <div className={`sidebar ${isOpen ? "open" : "closed"}`}>

            <div className="sidebar-header">

                <h4 style={{ color: "#5e5b5a" }}>TEAL</h4>

                <button className="close-btn" onClick={onClose}>
                    ✕
                </button>

            </div>

            <ul>
                { role==="ADMIN" && (
                <li>
                    <Link to="/employee">Employees</Link>
                </li>
                )}
               

                <li>
                    <Link to="/attendance">Attendance In</Link>
                </li>

                <li>
                    <Link to="/attendanceout">Attendance Out</Link>
                </li>
                <li>
                    <Link to="/attendancerpt">Attendance Report</Link>
                </li>

                <button
                    className="logout-btn"
                    onClick={() => {
                        sessionStorage.removeItem("token");
                        sessionStorage.removeItem("role");
                        window.location.href = "/";
                    }}
                >
                    Logout
                </button>
            </ul>

        </div>
    );
}

export default Sidebar;