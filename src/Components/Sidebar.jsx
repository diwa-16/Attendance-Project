import { Link } from "react-router-dom";

function Sidebar({ isOpen, onClose }) {

    return (
        <div className={`sidebar ${isOpen ? "open" : "closed"}`}>

            <div className="sidebar-header">

                <h4 style={{ color: "#5e5b5a" }}>TEAL</h4>

                <button className="close-btn" onClick={onClose}>
                    ✕
                </button>

            </div>

            <ul>
                <li>
                    <Link to="/employee">Employees</Link>
                </li>

                <li>
                    <Link to="/attendance">Attendance In</Link>
                </li>

                <li>
                    <Link to="/attendanceout">Attendance Out</Link>
                </li>
            </ul>

        </div>
    );
}

export default Sidebar;