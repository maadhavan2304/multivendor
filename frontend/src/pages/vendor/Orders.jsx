import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayaout";
import { getVendorOrders } from "../../services/vendorService";

function VendorOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await getVendorOrders();
            setOrders(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (

        <DashboardLayout>

            <h2>Customer Orders</h2>

            <hr />

            <div className="table-responsive">

                <table className="table table-striped table-hover">

                    <thead className="table-dark">

                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {orders.map((order) => (

                            <tr key={order.order_id}>

                                <td>{order.order_id}</td>
                                <td>{order.customer}</td>
                                <td>{order.product}</td>
                                <td>{order.quantity}</td>
                                <td>₹ {order.price}</td>
                                <td>{order.status}</td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}

export default VendorOrders;