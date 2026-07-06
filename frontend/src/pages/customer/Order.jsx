import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import {
    getOrder,
    simulatePayment
} from "../../services/orderService";

function Order() {

    const navigate = useNavigate();

    const location = useLocation();

    const orderId = location.state?.orderId;

    const [order, setOrder] = useState(null);

    const [loading, setLoading] = useState(false);

    useEffect(() => {

    if (orderId) {
        fetchOrder();
    }

}, [orderId]);

const fetchOrder = async () => {

    try {

        const res = await getOrder(orderId);

        setOrder(res.data.data);

    }
    catch (error) {

        console.log(error);

        toast.error("Failed to load order");

    }

};


    const handlePayment = async () => {

        try {

            setLoading(true);

            const response = await simulatePayment(order.id);

            toast.success(
                `Payment ${response.data.data.payment_result.toUpperCase()}`
            );

            navigate("/order-history");

        }
        catch (error) {

            console.log(error);

            toast.error("Payment Failed");

        }
        finally {

            setLoading(false);

        }

    };

    if (!order) {

        return (
            <DashboardLayout>
                <h3>Loading order...</h3>
            </DashboardLayout>
        );

    }

    return (

        <DashboardLayout>

            <h2>Order Checkout</h2>

            <hr />

            <div className="card p-3 mb-3">

                <h5>Order ID: {order.id}</h5>

                <h5>Total Price: ₹ {order.total_price}</h5>

                <h6>Status: {order.order_status}</h6>

            </div>

            <div className="card p-3 mb-3">

                <h5>Items</h5>

                {
                    order.items?.map((item, index) => (

                        <div
                            key={index}
                            className="border-bottom py-2"
                        >

                            <p>Product ID: {item.product_id}</p>

                            <p>Qty: {item.quantity}</p>

                            <p>Price: ₹ {item.price}</p>

                        </div>

                    ))
                }

            </div>

            <button
                className="btn btn-success w-100"
                onClick={handlePayment}
                disabled={loading}
            >

                {
                    loading
                        ? "Processing Payment..."
                        : "PAY NOW"
                }

            </button>

        </DashboardLayout>

    );

}

export default Order;