import { useEffect, useState } from "react";
import API_URL from "../api";

function AttendanceOut() {
    const [showForm, setShowForm] = useState(false)
    // const [getData, setgetData] = useState()
    const [filteremp, setFilterEmp] = useState([])
    const [filterdept, setFilterdept] = useState([])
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
    const current = getCurrentDateTime();
    const [empcodedata, SetEmpCodeData] = useState([]);
    const [outdata, SetoutData] = useState([]);
    const [selectedEmpCode, SetSelectedEmpCode] = useState("");
    
    const [attoutdata, SetOutAttData] = useState({
        ShiftTime: current.time,
        Date: current.date,
        extraHrs: "",
        hrs: ""
    });

     const getfiltDept = async (search) => {
    try {
        if (search.trim() === "") {
            await getAttOut();
            return;
        }

        const response = await fetch(
            `${API_URL}/AttendanceOut/DeptOutname?dept_name=${encodeURIComponent(search)}`
        );

        const result = await response.json();

        if (response.ok) {
            SetoutData(result);
        } else {
            SetoutData([]);
        }
    }
    catch (error) {
        console.error("Error:", error);
    }
};

   const getfiltemp = async (search) => {
    try {
        if (search.trim() === "") {
            await getAttOut();
            return;
        }

        const response = await fetch(
            `${API_URL}/AttendanceOut/filteremployees?emp_name=${encodeURIComponent(search)}`
        );

        const result = await response.json();

        if (response.ok) {
            SetoutData(result);
        } else {
            SetoutData([]);
        }
    }
    catch (error) {
        console.error("Error:", error);
    }
};

    useEffect(() => {
        getfiltemp(filteremp);
    }, [filteremp],);

    useEffect(() => {
        getfiltDept(filterdept)
    }, [filterdept])

    const getAttOut = async () => {
        try {
            const response = await fetch(`${API_URL}/AttendanceOut/all`, {
                method: "GET",
                headers:{
                    Authorization:`Bearer ${sessionStorage.getItem("token")}`
                }
            }
            );
            const result = await response.json();
            console.log(result);
            if (response.ok) {
                SetoutData(result);
            }
        } catch (error) {
            console.error("Error:", error);
        }
    }

    const getEmpCode = async () => {
        try {

            const response = await fetch(
                `${API_URL}/AttendanceOut/present-empcodes`,
                {
                    method: "GET"
                }
            );
            console.log(response);
            const result = await response.json();
            console.log(result);
            if (response.ok) {
                SetEmpCodeData(result.attendanceOut);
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
        getEmpCode();
        getAttOut();
    }, [])

    const addbtn = async () => {
        setShowForm(true)


    }
    const backbtn = async () => {
        setShowForm(false);
    }
    const saveBtn = async () => {
        const selectedEmployee = empcodedata.find(
            (emp) => emp.emp_Code === selectedEmpCode
        );
        console.log(selectedEmployee);
        try {
            const attendanceId = selectedEmployee.attendance_Id;
            console.log("Emp Code:", selectedEmpCode);
            console.log("Attendance ID:", attendanceId);
            const payload = {
                Attendance_Id: attendanceId,
                Emp_Code: selectedEmpCode,
                ShiftOut_Time: attoutdata.ShiftTime + ":00",
                Hours: attoutdata.hrs,
                Extra_Hours: attoutdata.extraHrs,
            };
            console.log("Payload:", payload);
            const response = await fetch(`${API_URL}/AttendanceOut`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            })
            const result = await response.text();
            console.log(result)
            if (response.ok) {
                alert("AttendanceOut Added Successfully");
                 // Refresh table
            await getAttOut();

            // Reset form
            SetOutAttData({
                ShiftTime: current.time,
                Date: current.date,
                extraHrs: "",
                hrs: ""
            });

            SetSelectedEmpCode("");
            }
        }
        catch (error) {
            console.error(error);
        }
    }


    return (
        <>


            <div className="container mt-3">
                <div className="card shadow-sm employee-card">
                    <div className="card-body employee-card-body mb-3">
                        {
                            !showForm && (
                                <div className="container mt-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h4>Attendance Out</h4>
                                        <button className="btn btn-primary"
                                            onClick={addbtn}  style={{
                                        height: "38px",
                                        backgroundColor: "#0e928f",
                                        borderColor: "#0e928f",
                                        color: "#fff"
                                    }}
                                        >
                                            Add
                                        </button>
                                    </div>

                                    <div className="row">
                                        <div className="col-md-3 mt-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Filter Employee Name"
                                                value={filteremp}
                                                onChange={(e) => setFilterEmp(e.target.value)}
                                            />
                                        </div>

                                        <div className="col-md-3 mt-4">
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Filter Department Name"
                                                value={filterdept}
                                                onChange={(e) => setFilterdept(e.target.value)}
                                            />
                                        </div>

                                    </div>

                                    <div className="table-responsive mt-4">
                                        <table className="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th>Employee</th>
                                                    <th>Department</th>
                                                    <th>Emp Code</th>
                                                    <th>Shift</th>
                                                    <th>Shift In</th>
                                                    <th>Shift Out</th>
                                                    <th>Hours</th>
                                                    <th>Extra Hours</th>
                                                    <th>Status</th>
                                                    <th>Date</th>
                                                    <th>Type</th>
                                                    {/* <th>Action</th> */}
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {outdata.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="7" className="text-center">
                                                            No Records Found
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    outdata.map((emp) => (
                                                        <tr key={emp.attendance_Id}>
                                                            <td>{emp.employeeName}</td>
                                                            <td>{emp.department}</td>
                                                            <td>{emp.emp_Code}</td>
                                                            <td>{emp.shift}</td>
                                                            <td>{emp.shiftIn_Time}</td>
                                                            <td>{emp.shiftOut_Time}</td>
                                                            <td>{emp.hours}</td>
                                                            <td>{emp.extra_Hours}</td>
                                                            <td>{emp.attendance_Status}</td>
                                                            <td>
                                                                {emp.attendance_Date
                                                                    ? emp.attendance_Date.split("T")[0]
                                                                    : ""}
                                                            </td>
                                                            <td>{emp.attendance_Type}</td>

                                                            {/* <td>
                                                                <i
                                                                    className="bi bi-pencil-square text-primary me-3"
                                                                    style={{ cursor: "pointer", fontSize: "20px" }}
                                                                    onClick={() => Editbtn(emp)}
                                                                ></i>

                                                                <i
                                                                    className="bi bi-trash text-danger"
                                                                    style={{ cursor: "pointer", fontSize: "20px" }}
                                                                    onClick={() => DeleteBtn(emp)}
                                                                ></i>
                                                            </td> */}
                                                        </tr>
                                                    ))
                                                )}
                                            </tbody>
                                        </table>

                                    </div>
                                </div>
                            )
                        }

                        {
                            showForm && (
                                <div className="row">
                                    <div className="d-flex justify-content-end align-items-end gap-2">


                                        <button className="btn btn-primary mt-3"
                                            onClick={saveBtn}  style={{
                                        height: "38px",
                                        backgroundColor: "#0e928f",
                                        borderColor: "#0e928f",
                                        color: "#fff"
                                    }}
                                        >
                                            Save
                                        </button>
                                        <button className="btn btn-secondary mt-3"
                                            onClick={backbtn} style={{backgroundColor:"#5e5b5a"}}
                                        >
                                            Back
                                        </button>
                                    </div>
                                    <div className="col-md-3 mt-3">
                                        <label className="form-label">EmpCode</label>
                                        <select
                                            className="form-select"
                                            value={selectedEmpCode}
                                            onChange={(e) => {
                                                SetSelectedEmpCode(e.target.value);

                                                SetOutAttData({
                                                    ...attoutdata,
                                                    emp_Code: e.target.value
                                                });
                                            }}
                                        >
                                            <option value="">Select EmpCode</option>

                                            {empcodedata.map((emp, index) => (
                                                <option key={emp.attendance_Id} value={emp.emp_Code}>
                                                    {emp.emp_Code}-{emp.employeeName}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-md-3 mt-3">
                                        <label className="form-label">ShiftOutTime</label>
                                        <input type="time" className="form-control" value={attoutdata.ShiftTime} onChange={(e) => SetOutAttData({
                                            ...attoutdata, ShiftTime: e.target.value
                                        })} />
                                    </div>
                                    <div className="col-md-3 mt-3">
                                        <label className="form-label">
                                            Hours
                                        </label>
                                        <input
                                            type="number"
                                            value={attoutdata.hrs}
                                            onChange={(e) => SetOutAttData({
                                                ...attoutdata,
                                                hrs: e.target.value
                                            })}
                                            className="form-control"
                                            placeholder="Enter Hours"
                                        />
                                    </div>
                                    <div className="col-md-3 mt-3">
                                        <label className="form-label">
                                            Extra Hours
                                        </label>
                                        <input
                                            type="number"
                                            value={attoutdata.extraHrs}
                                            onChange={(e) => SetOutAttData({
                                                ...attoutdata,
                                                extraHrs: e.target.value
                                            })}
                                            className="form-control"
                                            placeholder="Extra Hrs"
                                        />
                                    </div>

                                </div>
                            )
                        }



                    </div>

                </div>

            </div>
        </>
    )
}
export default AttendanceOut