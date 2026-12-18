import { useEffect, useState } from "react"
import API_URL from "../api.js";
import "../CSS/Employee.css";
import AttendanceIn from "../Master/AttendanceIn.jsx";

function Employee() {
    const today = new Date().toLocaleDateString('en-CA');

    const [showForm, setShowForm] = useState(false)
    const [formData, setShowFormData] = useState({
        EmployeeName: "",
        emp_Code: "",
        age: "",
        mobile_no: "",
        location: "",
        Department: "",
        salary: "",
        Blood_Grp: "",
        vendor: "",
        DOJ: "",
        City: "",
        State: "",
        Pincode: "",
        Address: "",
        From_Date: "",
        To_Date: today,
        
    })
    const [getData, setgetData] = useState([]);

    const [selectedEmpId, setSelectedEmpId] = useState(null);
    const [filteremp, setFilterEmp] = useState([])
    const [filterdept, setFilterdept] = useState([])
    const [filterdate, setFilterdate] = useState([])
    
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
                setgetData(result);
            }
            else {

                console.log("Failed to fetch employees");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    const getEmpCode = async () => {
        try {
            const response = await fetch(`${API_URL}/Employee/GenEmpCode`);

            const data = await response.json();
            setShowFormData(prev => ({
            ...prev,
            emp_Code: data.emp_Code
        }));

            return data.emp_Code;
        }
        catch (error) {
            console.log(error);
            return "";
        }
    };

    const getfiltemp = async (search) => {
        try {
            const response = await fetch(
                `${API_URL}/Employee/FilterEmp?emp_name=${encodeURIComponent(search)}`
            );

            const result = await response.json();

            if (response.ok) {
                setgetData(result);
            } else {
                setgetData([]);
                console.log("Failed to fetch employees");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    const filterDate = async (fromDate) => {
        try {
            const response = await fetch(
                `${API_URL}/Employee/DateFilter?From_Date=${fromDate}`
            );

            const result = await response.json();

            if (response.ok) {
                setgetData(result);
            } else {
                setgetData([]);
                console.log("Failed to fetch employees");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    const getfiltDept = async (search) => {
        try {
            const response = await fetch(`${API_URL}/Employee/FilterDept?dept_name=${encodeURIComponent(search)}`);
            const result = await response.json();
            if (response.ok) {
                setgetData(result);
            } else {
                setgetData([]);
                console.log("Failed to fetch employees");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    }

    useEffect(() => {
        getEmployees();
        ;
    }, []);

    useEffect(() => {
        getfiltemp(filteremp);
    }, [filteremp],);

    useEffect(() => {
        getfiltDept(filterdept)
    }, [filterdept])
    useEffect(() => {
        filterDate(filterdate)
    }, [filterdate])

    useEffect(()=>{
        selectedEmpId
    })

    const SaveEmployee = async () => {
        try {
            let response;
            if (selectedEmpId === null) {
                response = await fetch(`${API_URL}/Employee/CreateEmployee`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                });
                console.log(response,"Create Success")

            }
            else {
                response = await fetch(`${API_URL}/Employee/UpdateEmployee/${selectedEmpId}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData)
                });
            }
            const result = await response.text();
            console.log(result);

            if (response.ok) {
                alert(selectedEmpId === null ? "Employee Added Successfully" : "Employee Updated Successfuly")
                setShowForm(false);
                setSelectedEmpId(null);
                setShowFormData({
                    EmployeeName: "",
                    Emp_Code: "",
                    age: "",
                    mobile_no: "",
                    location: "",
                    Department: "",
                    salary: "",
                    Blood_Grp: "",
                    vendor: "",
                    DOJ: "",
                    City: "",
                    State: "",
                    Pincode: "",
                    Address: ""
                });
                getEmployees();
            } else {
                alert("Failed: " + result);
            }
        }

        catch (error) {
            console.error("Error:", error);
        }

    }

   


    const Editbtn = (emp) => {
        console.log(emp);
        console.log(emp.emp_Code);
        setShowForm(true)
        setSelectedEmpId(emp.empId);
        setShowFormData({
            EmployeeName: emp.employeeName,
            emp_Code: emp.emp_Code,
            age: emp.age,
            mobile_no: emp.mobile_no,
            location: emp.location,
            Department: emp.department,
            salary: emp.salary,
            Blood_Grp: emp.blood_Grp,
            vendor: emp.vendor,
            DOJ: emp.doj ? emp.doj.split("T")[0] : "",
            City: emp.city,
            State: emp.state,
            Pincode: emp.pincode,
            Emergency_Contact: emp.emergency_Contact,
            Address: emp.address
        })
        ;
    }

    const DeleteBtn = async (emp) => {
        console.log("Deleting EmpId:", emp.empId);

        try {
            const response = await fetch(
                `${API_URL}/Employee/DeleteEmployee/${emp.empId}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.text();

            console.log(result);

            if (response.ok) {
                alert("Employee Deleted Successfully");
                getEmployees();
            }
            else {
                alert("Failed to Delete Employee");
            }
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    const addbtn = async () => {
        await getEmpCode();
        (setShowForm.emp_Code);
        setShowForm(true)
        setShowFormData({
            EmployeeName: "",
            emp_Code: "",
            age: "",
            mobile_no: "",
            location: "",
            Department: "",
            salary: "",
            Blood_Grp: "",
            vendor: "",
            DOJ: "",
            City: "",
            State: "",
            Pincode: "",
            Address: ""
        });

        const code = await getEmpCode();
        console.log("Generated Employee Code:", code);
        setShowFormData(prev => ({
            ...prev,
            EmpCode: code
        }));

    }

    return (
        <>
            <div className="container mt-3">
                <div className="card shadow-sm employee-card">
                    <div className="card-body employee-card-body">
                        {
                            !showForm && (
                                <div className="container mt-3">
                                    <div className="d-flex justify-content-between align-items-center">
                                        <h4>Employee</h4>
                                        <button className="btn btn-primary"
                                          style={{
                                        height: "38px",
                                        backgroundColor: "#0e928f",
                                        borderColor: "#0e928f",
                                        color: "#fff"
                                    }}
                                            //  onClick={() => setShowForm(true)}
                                            onClick={addbtn}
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
                                        <div className="col-md-3 mt-4">
                                            <input
                                                type="date"
                                                value={formData.From_Date}
                                                max={formData.To_Date}
                                                onChange={(e) => {
                                                    const selectedDate = e.target.value;

                                                    setShowFormData({
                                                        ...formData,
                                                        From_Date: selectedDate
                                                    });

                                                    filterDate(selectedDate);
                                                }}
                                                className="form-control"
                                            />
                                        </div>
                                        <div className="col-md-3 mt-4">
                                            <input
                                                type="date"
                                                value={formData.To_Date}
                                                readOnly
                                                className="form-control"
                                            />
                                        </div>
                                    </div>

                                    <div className="table-responsive mt-4">
                                        <table className="table table-hover">
                                            <thead>
                                                <tr>
                                                    <th>Employee Name</th>
                                                    <th>EmpCode</th>
                                                    <th>Date Of Joining</th>
                                                    <th>Department</th>
                                                    <th>Age</th>
                                                    <th>Mobile No</th>
                                                    <th>Location</th>
                                                    {/* <th>Salary</th> */}
                                                    <th>Action</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {getData.length === 0 ? (
                                                    <tr>
                                                        <td colSpan="7" className="text-center">
                                                            No Records Found
                                                        </td>
                                                    </tr>
                                                ) : (
                                                    getData.map((emp) => (
                                                        <tr key={emp.empId}>
                                                            <td>{emp.employeeName}</td>
                                                            <td>{emp.emp_Code}</td>
                                                            <td>{emp.doj ? emp.doj.split("T")[0] : ""}</td>
                                                            <td>{emp.department}</td>
                                                            <td>{emp.age}</td>
                                                            <td>{emp.mobile_no}</td>
                                                            <td>{emp.location}</td>

                                                            {/* <td>{emp.salary}</td> */}
                                                            <td>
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
                                                            </td>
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
                                <div>
                                    <div className="container mt-3">
                                        <div className="row">
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Employee Name
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Enter Employee Name"
                                                    value={formData.EmployeeName}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        EmployeeName: e.target.value
                                                    })}
                                                />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Employee Code
                                                </label>
                                                <input
                                                    type="text"
                                                    // readOnly
                                                    className="form-control"
                                                    placeholder="Enter Employee Code"
                                                    value={formData.emp_Code}
                                                //  onChange={(e) => setShowFormData({
                                                //     ...formData,
                                                //      emp_Code: e.target.value
                                                //  })}

                                                />
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    DOJ
                                                </label>

                                                <input
                                                    type="date"
                                                    value={formData.DOJ}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        DOJ: e.target.value
                                                    })}
                                                    className="form-control"
                                                />
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Age
                                                </label>
                                                <input
                                                    type="number"
                                                    value={formData.age}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        age: e.target.value
                                                    })}
                                                    className="form-control"
                                                    placeholder="Enter Age"
                                                />
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Mobile No
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.mobile_no}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        mobile_no: e.target.value
                                                    })}
                                                    className="form-control"
                                                    placeholder="Enter Mobile No"
                                                />
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Location
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.location}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        location: e.target.value
                                                    })}
                                                    className="form-control"
                                                    placeholder="Enter Location"
                                                />
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">Department</label>
                                                <select
                                                    className="form-select"
                                                    value={formData.Department}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        Department: e.target.value
                                                    })}
                                                >
                                                    <option value="">Select Department</option>
                                                    <option value="Software">Software</option>
                                                    <option value="HR">HR</option>
                                                    <option value="Mechanical">Mechanical</option>
                                                    <option value="Electrical">Electrical</option>
                                                    <option value="Vision">Vision</option>
                                                </select>
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Salary
                                                </label>
                                                <input
                                                    type="number"
                                                    value={formData.salary}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        salary: e.target.value
                                                    })}
                                                    className="form-control"
                                                    placeholder="Enter Salary"
                                                />
                                            </div>

                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Vendor
                                                </label>

                                                <select
                                                    value={formData.vendor}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        vendor: e.target.value
                                                    })}
                                                    className="form-select"
                                                >
                                                    <option value="">Select Vendor</option>
                                                    <option value="Emblaze_Solutions">Emblaze Solutions</option>
                                                    <option value="First_Meredian">First Meridian</option>
                                                    <option value="MNRP">MNRP</option>
                                                </select>
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">Blood Group</label>
                                                <select
                                                    value={formData.Blood_Grp}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData,
                                                        Blood_Grp: e.target.value
                                                    })}
                                                    className="form-select"
                                                >
                                                    <option value="">Select Blood Group</option>
                                                    <option value="A+">A+</option>
                                                    <option value="A-">A-</option>
                                                    <option value="B+">B+</option>
                                                    <option value="B-">B-</option>
                                                    <option value="O+">O+</option>
                                                    <option value="O-">O-</option>
                                                    <option value="AB+">AB+</option>
                                                    <option value="AB-">AB-</option>
                                                </select>
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Emergency Contact
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.Emergency_Contact}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData, Emergency_Contact: e.target.value
                                                    })}
                                                    className="form-control"
                                                    placeholder="Enter Emergency"
                                                />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    City
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.City}
                                                    className="form-control"
                                                    placeholder="Enter City"
                                                    onChange={(e) => setShowFormData({
                                                        ...formData, City: e.target.value
                                                    })}
                                                />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    State
                                                </label>
                                                <input
                                                    type="text"
                                                    value={formData.State}
                                                    onChange={(e) => setShowFormData({
                                                        ...formData, State: e.target.value
                                                    })}
                                                    className="form-control"
                                                    placeholder="Enter State"
                                                />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Pincode
                                                </label>
                                                <input
                                                    type="text"
                                                    onChange={(e) => setShowFormData({
                                                        ...formData, Pincode: e.target.value
                                                    })}
                                                    value={formData.Pincode}
                                                    className="form-control"
                                                    placeholder="Enter Pincode"
                                                />
                                            </div>
                                            <div className="col-md-3 mb-3">
                                                <label className="form-label">
                                                    Address
                                                </label>
                                                <input
                                                    type="text"
                                                    onChange={(e) => setShowFormData({
                                                        ...formData, Address: e.target.value
                                                    })}
                                                    value={formData.Address}
                                                    className="form-control"
                                                    placeholder="Enter Address"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="container mt-4">
                                        <div className="d-flex justify-content-end gap-2">
                                            <button type="button" className="btn btn-secondary" style={{backgroundColor:"#5e5b5a"}} onClick={() => setShowForm(false)}>Back</button>
                                            <button type="button" className="btn btn-primary"  style={{
                                        height: "38px",
                                        backgroundColor: "#0e928f",
                                        borderColor: "#0e928f",
                                        color: "#fff"
                                    }} onClick={SaveEmployee}>Save</button>
                                            <button type="button" className="btn btn-danger">Delete</button>
                                        </div>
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

export default Employee