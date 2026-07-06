import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
    getCart,
    updateCartItem,
    removeCartItem,
    placeOrder
} from "../../services/cartService";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Cart() {
    
    const navigate = useNavigate();
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCart();
    }, []);

const fetchCart = async () => {

    try {

        const response = await getCart();

        setCart(response.data.data);  

    } catch (error) {
        console.log(error);
    }

};

    useEffect(() => {
    loadCart();
}, []);

const loadCart = async () => {

    try {

        const response = await getCart();

        setCart(response.data.data);

    }
    catch (error) {

        console.log(error);

    }
    finally {

        setLoading(false);

    }

};


const handleQuantity = async (productId, quantity) => {

    try {

        await updateCartItem(productId, quantity);

        loadCart();

    }
    catch (error) {

        console.log(error);

    }

};

    // Remove item
const handleRemove = async (productId) => {

    try {

        await removeCartItem(productId);

        loadCart();

    }
    catch (error) {

        console.log(error);

    }

};
    // Place order
const handlePlaceOrder = async () => {

    try {

        const response = await placeOrder();

        const order = response.data.data;

        navigate("/order", {
            state: {
                orderId: order.id
            }
        });

        toast.success("Order placed successfully!");
        
        loadCart();

        
        // if (!order?.id) {
        //     toast.error("Order creation failed");
        //     return;
        // }
    }
    catch (error) {
        console.log(error);
        toast.error("Order failed");
    }

};

    if (loading) {
    return (
        <DashboardLayout>
            <h3>Loading...</h3>
        </DashboardLayout>
    );
}



if (!cart || cart.items.length === 0) {

    return (

        <DashboardLayout>

            <h2>My Cart</h2>

            <hr />

            <h4>Your cart is empty.</h4>

        </DashboardLayout>

    );

}

    return (

       <DashboardLayout>

    <h2>My Cart</h2>

    <hr />

    {
        cart.items.map((item) => (

            <div
                key={item.product_id}
                className="card mb-3"
            >

                <div className="card-body">

                    <h5>{item.product_name}</h5>

                    <p>Price : ₹ {item.price}</p>

                    <p>Total : ₹ {item.total}</p>

                    <div className="d-flex align-items-center gap-2">

                        <button
                            className="btn btn-outline-danger"
                            onClick={() =>
                                handleQuantity(
                                    item.product_id,
                                    item.quantity - 1
                                )
                            }
                        >
                            -
                        </button>

                        <span>{item.quantity}</span>

                        <button
                            className="btn btn-outline-success"
                            onClick={() =>
                                handleQuantity(
                                    item.product_id,
                                    item.quantity + 1
                                )
                            }
                        >
                            +
                        </button>

                        <button
                            className="btn btn-danger ms-auto"
                            onClick={() =>
                                handleRemove(item.product_id)
                            }
                        >
                            Remove
                        </button>

                    </div>

                </div>

            </div>

        ))
    }

<div className="card mt-4">

    <div className="card-body">

        <h5>Total Products : {cart.total_products}</h5>

        <h4>Total Price : ₹ {cart.total_price}</h4>

        <button
            className="btn btn-success mt-3"
            disabled={!cart || cart.length === 0}
            onClick={handlePlaceOrder}
        >
            Place Order
        </button>

    </div>

</div>


</DashboardLayout>

    );

}

export default Cart;