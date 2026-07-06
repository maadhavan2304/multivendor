import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

function DashboardLayout({ children }) {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const user = token ? jwtDecode(token) : null;

    const role = user?.role;   //To get role

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (

<div className="d-flex flex-column min-vh-100">

{/* TOP BAR */}
<nav className="navbar navbar-expand-lg navbar-dark bg-success px-3">

    {/* LEFT - APP NAME */}
<span className="navbar-brand fw-bold">

    E-Shopping

    {role === "admin" && (
    <span className="ms-2 px-3 py-1 rounded-pill bg-warning text-dark">
        👑 Admin
    </span>
)}

{role === "vendor" && (
    <span className="ms-2 px-3 py-1 rounded-pill bg-success text-white">
        🛍 Vendor
    </span>
)}

</span>

    {/* RIGHT - NAVIGATION + USER */}
    <div className="d-flex align-items-center gap-3">
        
        {/* ROLE BASED NAV */}
{role === "customer" && (
    <div className="btn-group" role="group">

        <button
            className="btn btn-outline-light"
            onClick={() => navigate("/dashboard")}
        >
            Dashboard
        </button>

        <button
            className="btn btn-outline-light"
            onClick={() => navigate("/cart")}
        >
            My Cart
        </button>

        <button
            className="btn btn-outline-light"
            onClick={() => navigate("/order-history")}
        >
            Order History
        </button>

    </div>
)}

        {role === "vendor" && (
            <div className="btn-group" role="group">
                <button className="btn btn-outline-light" onClick={() => navigate("/vendor/dashboard")}>Dashboard</button>
                <button className="btn btn-outline-light" onClick={() => navigate("/vendor/orders")}>Orders</button>
            </div>
        )}


        {role === "admin" && (
            <div className="btn-group" role="group">
                <button className="btn btn-outline-light" onClick={() => navigate("/admin/dashboard")}>Dashboard</button>
                <button className="btn btn-outline-light" onClick={() => navigate("/admin/vendors")}>Vendors</button>
            </div>
        )}

        {/* USER INFO */}
        <span className="text-white">
            Welcome, {user?.username}
        </span>

        {/* LOGOUT */}
        <button
            className="btn btn-danger btn-sm"
            onClick={handleLogout}
        >
            Logout
        </button>

    </div>

</nav>

            {/* PAGE CONTENT */}
            <div className="container mt-4">
                {children}
            </div>
<footer className="bg-dark text-light text-center py-3 mt-auto">

    <small>
        © {new Date().getFullYear()} E-Shopping Platform. All rights reserved.
    </small>

</footer>


        </div>


    );
}

export default DashboardLayout;