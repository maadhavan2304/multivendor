import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/customer/Dashboard";
import Cart from "../pages/customer/Cart";
import Order from "../pages/customer/Order";
import OrderHistory from "../pages/customer/OrderHistory";
import AdminProducts from "../pages/admin/Dashboard";
import AdminVendorList from "../pages/admin/VendorList";
import VendorDashboard from "../pages/vendor/Dashboard";
import VendorOrders from "../pages/vendor/Orders";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/order" element={<Order />} />
                <Route path="/order-history" element={<OrderHistory />} />
                <Route path="/admin/dashboard" element={<AdminProducts />} />
                <Route path="/admin/vendors" element={<AdminVendorList />} />
                <Route path="/vendor/dashboard" element={<VendorDashboard />} />
                <Route path="/vendor/orders" element={<VendorOrders />} />
            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;