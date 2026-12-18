import { useEffect, useState } from "react";
import API_URL from "../api";

function AttendanceIn(getempCodev) {
    const getCurrentDateTime = () => {
        const now = new Date();

        const date = new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Kolkata",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }).format(now);

        const time = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        }).format(now);

        return { date, time };
    };
    const [empcodedata, SetEmpCodeData] = useState([]);
    const [selectedEmpCode, SetSelectedEmpCode] = useState("");
    const current = getCurrentDateTime();
    const [attdata, SetAttData] = useState({
        emp_Code: "",
        Shift: "",
        ShiftTime: current.time,
        Date: current.date
    });


    const getEmployees = async () => {
        try {
            const response = await fetch(
                `${API_URL}/Employee/GetAllEmployees`,
                {
                    method: "GET"
                }
            );
            const result = await response.json();
            console.log(result);
            if (response.ok) {
                SetEmpCodeData(result);
            }

            else {

                console.log("Failed to fetch employees");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
        getEmployees();
    }, [])

    const saveattendance = async () => {
        try {

            const selectedEmployee = empcodedata.find(
                (emp) => emp.emp_Code === selectedEmpCode
            );

            if (!selectedEmployee) {
                alert("Please select EmpCode");
                return;
            }

            const payload = {
                EmpId: selectedEmployee.empId,
                Emp_Code: selectedEmpCode,
                Shift: attdata.Shift,
                ShiftIn_Time: attdata.ShiftTime + ":00",
                ShiftOut_Time: null,
                Hours: 0,
                Extra_Hours: 0,
                Attendance_Status: "Present",
                Attendance_Date: attdata.Date,
                AttType: ""
            };

            console.log(API_URL);
            const response = await fetch(`${API_URL}/AttendanceIn/CreateAttendance`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(payload)
                }

            );
            console.log(response);
            const result = await response.text();

            console.log(result);


            if (response.ok) {
                alert("Attendance Saved Successfully");
                SetAttData({
                    emp_Code: "",
                    ShiftTime: current.time,
                    Date: current.date
                });
                // Clear selected employee
                SetSelectedEmpCode("");
            }
            else {
                alert("Failed: " + result);
            }

        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    return (
        <>
            <div className="container mt-3">
                <div className="card shadow-sm employee-card">
                    <div className="card-body employee-card-body mb-3">
                         <div className="container mt-3">

                        
                        <div className="d-flex justify-content-between align-items-center">
                            
                            <h4>AttendanceIn</h4>
                        </div>
                         </div>
                        <div className="row">
                            <div className="col-md-3 mt-3">
                                <label className="form-label">EmpCode</label>

                                <select
                                    className="form-select"
                                    value={selectedEmpCode}
                                    onChange={(e) => {
                                        SetSelectedEmpCode(e.target.value);

                                        SetAttData({
                                            ...attdata,
                                            EmpCode: e.target.value
                                        });
                                    }}
                                >
                                    <option value="">Select EmpCode</option>

                                    {empcodedata.map((emp, index) => (
                                        <option key={index} value={emp.emp_Code}>
                                            {emp.emp_Code}-{emp.employeeName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="col-md-2 mt-3">
                                <label className="form-label">Shift</label>
                                <select className="form-select" value={attdata.Shift}
                                    onChange={(e) => SetAttData({
                                        ...attdata, Shift: e.target.value
                                    })}
                                >   <option value="">Select Shift</option>
                                    <option value="A">A</option>
                                    <option value="B">B</option>
                                    <option value="C">C</option>
                                </select>
                            </div>

                            <div className="col-md-2 mt-3">
                                <label className="form-label">ShiftTime</label>
                                <input type="time" className="form-control" value={attdata.ShiftTime} onChange={(e) => SetAttData({
                                    ...attdata, ShiftTime: e.target.value
                                })} />
                            </div>

                            <div className="col-md-2 mt-3">
                                <label className="form-label">Date</label>
                                <input
                                    type="date"
                                    className="form-control" value={attdata.Date}
                                    onChange={(e) => SetAttData({
                                        ...attdata, Date: e.target.value
                                    })}
                                />
                            </div>

                            <div className="col-md-3 mt-3 d-flex gap-2 align-items-end justify-content-center justify-content-md-start">
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    style={{
                                        height: "38px",
                                        backgroundColor: "#0e928f",
                                        borderColor: "#0e928f",
                                        color: "#fff"
                                    }}
                                    onClick={saveattendance}
                                >
                                    Save
                                </button>
                                {/* <button
                                    type="button"
                                    className="btn btn-danger"
                                    style={{ height: "38px" }}
                                >
                                    Delete
                                </button> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}
export default AttendanceIn

