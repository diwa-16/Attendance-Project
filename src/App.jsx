import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'

import Employee from '../src/Master/Employee.jsx'
import AttendanceIn from '../src/Master/AttendanceIn.jsx'
import AttendanceOut from '../src/Master/AttendanceOut.jsx'
import Login from '../src/Master/Login.jsx'
import Layout from '../src/Layouts/layout.jsx'
import AttendanceRPT from './Report/AttendanceRPT.jsx'
import ProtectedRoute from './Layouts/ProtectedRoute.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

   return (
    <Routes>

            {/* Login */}
            <Route path="/" element={<Login />} />

            {/* ADMIN Only */}
            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
                <Route element={<Layout />}>
                    <Route path="/employee" element={<Employee />} />
                </Route>
            </Route>

            {/* ADMIN, HR and EMPLOYEE */}
            <Route element={
                <ProtectedRoute allowedRoles={["Admin", "HR", "Employee"]} />
            }>
                <Route element={<Layout />}>
                    <Route path="/attendance" element={<AttendanceIn />} />

                    <Route path="/attendanceout" element={<AttendanceOut />} />

                    <Route path="/attendancerpt" element={<AttendanceRPT />} />
                </Route>
            </Route>

        </Routes>
  )
}

export default App
