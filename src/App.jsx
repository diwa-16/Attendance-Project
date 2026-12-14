import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'

import Employee from '../src/Master/Employee.jsx'
import AttendanceIn from '../src/Master/AttendanceIn.jsx'
import AttendanceOut from '../src/Master/AttendanceOut.jsx'
import Login from '../src/Master/Login.jsx'
import Layout from '../src/Layouts/layout.jsx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

   return (
    <Routes>

            {/* Login without Sidebar and Navbar */}
            <Route path="/" element={<Login />} />

            {/* Common Layout */}
            <Route element={<Layout />}>

                <Route path="/employee" element={<Employee />} />

                <Route path="/attendance" element={<AttendanceIn />} />

                <Route path="/attendanceout" element={<AttendanceOut />} />

            </Route>

        </Routes>
  )
}

export default App
