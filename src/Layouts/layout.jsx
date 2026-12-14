import { Outlet } from "react-router-dom";
import {useState } from "react";
import Sidebar from "../../src/Components/Sidebar";
import Navbar from "../../src/Components/Navbar";

function Layout() {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="main-layout">

            <Sidebar isOpen={isOpen}
                onClose={() => setIsOpen(false)} />

             <div className={`content-area ${isOpen ? "expanded" : "full-width"}`}>

                <Navbar
                    onMenuClick={() => setIsOpen(true)}
                    isOpen={isOpen}
                />

                <div className="page-content">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default Layout;