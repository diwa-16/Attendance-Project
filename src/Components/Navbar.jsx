function Navbar({onMenuClick,isOpen }) {

    return (
        <div className="navbar">
           {!isOpen && (
                <button
                    className="menu-btn"
                    onClick={onMenuClick}
                >
                    ☰
                </button>
            )}

            <h5 style={{color:"#5e5b5a"}}>Employee Management System</h5>

            <button
                onClick={() => {
                    sessionStorage.removeItem("token");
                    window.location.href = "/login";
                }}
            >
                Logout
            </button>

        </div>
    );
}

export default Navbar;