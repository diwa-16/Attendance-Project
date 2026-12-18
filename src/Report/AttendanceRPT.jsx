import { useEffect } from "react";
import API_URL from "../api.js";
import { useState } from "react"
import ExcelJS from "exceljs";

function AttendaceRPT() {
    const [getData, setgetData] = useState([]);
    const today = new Date().toLocaleDateString("en-CA");
    const [formData, setFormData] = useState({
        From_Date: today,
        To_Date: today,
        
    });

const exportExcel = async () => {
    if (getData.length === 0) {
        alert("No Records Found");
        return;
    }

    const workbook = new ExcelJS.Workbook();
    const fill = (color) => ({ type: "pattern", pattern: "solid", fgColor: { argb: color } });
    const thin = { style: "thin" };

    // Employee wise group
    const groups = {};
    getData.forEach((row) => {
        (groups[row.emp_Code] ||= []).push(row);
    });

    Object.entries(groups).forEach(([empCode, rows]) => {
        rows.sort((a, b) => a.attendance_Date.localeCompare(b.attendance_Date));

        const lastDate = new Date(rows[rows.length - 1].attendance_Date.split("T")[0]);
        const month = lastDate.toLocaleString("en-US", { month: "short", timeZone: "UTC" }).toUpperCase();
        const year = String(lastDate.getUTCFullYear()).slice(-2);

        const sheet = workbook.addWorksheet(empCode.replace(/[\\/?*[\]:]/g, "-").slice(0, 31));

        // Title row
        sheet.addRow([`${rows[0].employee} || ${rows[0].vendor || "Emblaze"} || ${empCode} || ${month} -${year}`]);
        sheet.mergeCells("A1:E1");

        // Header row
        sheet.addRow(["Date", "Shift", "Hrs", "Extra Hrs", "Attendance"]);

        // Data rows
        rows.forEach((r) => {
            sheet.addRow([
                new Date(r.attendance_Date.split("T")[0]),
                r.shift,
                Number(r.hours || 0),
                Number(r.extra_Hours || 0),
                r.attendance_Status
            ]);
        });

        // Total Days row
        const lastDataRow = sheet.rowCount;
        const isPresent = (s) => ["present", "p"].includes(String(s || "").trim().toLowerCase());
const presentCount = rows.filter((r) => isPresent(r.attendance_Status)).length;
const extraTotal = rows.reduce((sum, r) => sum + Number(r.extra_Hours || 0), 0);

console.log("Status values:", rows.map((r) => r.attendance_Status), "Total:", presentCount);

const totalRow = sheet.addRow(["", "", "Total Days", extraTotal, presentCount]);

        // Format and width
        sheet.getColumn(1).numFmt = 'dddd", "mmmm" "d", "yyyy';
        sheet.columns.forEach((col, i) => (col.width = i === 0 ? 32 : 14));

        // Colors, border, alignment
        sheet.eachRow((row, rowNo) => {
            for (let c = 1; c <= 5; c++) {
                const cell = row.getCell(c);
                cell.alignment = { horizontal: "center" };
                cell.border = { top: thin, left: thin, bottom: thin, right: thin };

                if (rowNo === 1) cell.fill = fill("FFDDEBF7");
                if (rowNo === 2) cell.fill = fill("FFFFF2CC");
                if (rowNo === totalRow.number) cell.fill = fill("FFA4C2F4");

                if (rowNo <= 2 || rowNo === totalRow.number) cell.font = { bold: true };
            }
        });
    });

    // Download
    const buffer = await workbook.xlsx.writeBuffer();
    const url = URL.createObjectURL(new Blob([buffer]));
    const link = document.createElement("a");
    link.href = url;
    link.download = `Attendance_${formData.From_Date}_to_${formData.To_Date}.xlsx`;
    link.click();
    URL.revokeObjectURL(url);
};


    // Get Attendance Report
    const getEmployees = async (fromDate, toDate) => {
        try {
            const response = await fetch(
                `${API_URL}/AttendanceRPT/GetAttendanceRpt?from_date=${fromDate}&To_date=${toDate}`,
                {
                    method: "GET",
                    headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`
        }
                }
            );

            if (!response.ok) {
                const errorText = await response.text();
                console.log("API Error:", response.status, errorText);
                return;
            }

            const result = await response.json();

            console.log(result);
            setgetData(Array.isArray(result) ? result : []);
        }
        catch (error) {
            console.error("Error:", error);
        }
    };

    useEffect(() => {
    if (formData.From_Date && formData.To_Date) {
        getEmployees(
            formData.From_Date,
            formData.To_Date,
            formData.EmpId
        );
    }
}, [
    formData.From_Date,
    formData.To_Date,
    formData.EmpId
]);

    const filterDate = (selectedDate) => {

        setFormData({
            ...formData,
            From_Date: selectedDate
        });

        if (selectedDate > formData.To_Date) {
            alert("From Date cannot be greater than To Date");
            return;
        }

        getEmployees(selectedDate, formData.To_Date);
    };

    return (
        <>
            <div className="container mt-3">
                <div className="card shadow-sm employee-card">

                    <div className="card-body employee-card-body">

                        <div className="container mt-3">

                            {/* Heading */}
                            <div className="d-flex justify-content-between align-items-center">
                                <h4>Attendance Report</h4>
                            </div>

                            {/* Date Filter */}
                            <div className="row">

                                <div className="col-md-3 mt-4">
                                    <input
                                        type="date"
                                        value={formData.From_Date}
                                        max={formData.To_Date}
                                        onChange={(e) => {
                                            const selectedDate = e.target.value;

                                            setFormData({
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
                                <div className="col-md-3 mt-4">
                               <button type="button" class="btn btn-success" onClick={exportExcel}>
                                   Excel
                               </button>
                                </div>

                            </div>

                            {/* Attendance Table */}
                            <div className="table-responsive mt-4">

                                <table className="table table-hover">

                                    <thead>
                                        <tr>
                                            <th>Employee Name</th>
                                            <th>Emp Code</th>
                                            <th>Attendance Date</th>
                                            <th>Status</th>
                                            <th>Shift</th>
                                            <th>Shift In</th>
                                            <th>Shift Out</th>
                                            <th>Hours</th>
                                            <th>Extra Hours</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {!Array.isArray(getData) || getData.length === 0 ? (
                                            <tr>
                                                <td colSpan="9" className="text-center">
                                                    No Records Found
                                                </td>
                                            </tr>
                                        ) : (
                                            getData.map((emp) => (
                                                <tr key={emp.attendance_Id}>
                                                    <td>{emp.employee}</td>
                                                    <td>{emp.emp_Code}</td>
                                                    <td>
                                                        {emp.attendance_Date?.split("T")[0]}
                                                    </td>
                                                    <td>{emp.attendance_Status}</td>
                                                    <td>{emp.shift}</td>
                                                    <td>{emp.shiftIN_Time}</td>
                                                    <td>{emp.shiftOut_Time}</td>
                                                    <td>{emp.hours}</td>
                                                    <td>{emp.extra_Hours}</td>
                                                </tr>
                                            ))
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                    </div>

                </div>
            </div>

        </>
    )
}

export default AttendaceRPT