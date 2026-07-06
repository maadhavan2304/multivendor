import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getOrders } from "../../services/orderService";


function OrderHistory() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {

        try {

            const response = await getOrders();
            setOrders(response.data.data);

        }
        catch (error) {
            console.log(error);
        }
        finally {
            setLoading(false);
        }

    };

    if (loading) {
        return (
            <DashboardLayout>
                <h3>Loading Orders...</h3>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>

            <h2 className="mb-4">My Orders</h2>

            {orders.length === 0 ? (
                <h4>No orders found</h4>
            ) : (

                orders.map((order) => (

                    <div key={order.id} className="card mb-3 p-3">

                        {/* ORDER HEADER */}
                        <div className="d-flex justify-content-between">

                            <h5>Order ID: {order.id}</h5>

                            <span
                                className={
                                    order.order_status === "Paid"
                                        ? "text-success"
                                        : order.order_status === "Pending"
                                        ? "text-warning"
                                        : "text-danger"
                                }
                            >
                                {order.order_status}
                            </span>

                        </div>

                        <p>Total Price: ₹ {order.total_price}</p>

                        {/* ITEMS */}
                        <div className="mt-2">

                            {order.items?.map((item, index) => (

                                <div
                                    key={index}
                                    className="border-bottom py-1"
                                >

                                    <small>
                                        {item.product_name} |
                                        Qty: {item.quantity} |
                                        ₹ {item.price}
                                    </small>

                                </div>

                            ))}

                        </div>

                    </div>

                ))

            )}

        </DashboardLayout>
    );
}

export default OrderHistory;