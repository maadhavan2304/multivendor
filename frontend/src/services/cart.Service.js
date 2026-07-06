import api from "./api";

export const getCart = () => {
    return api.get("/cart/list");
};

export const addToCart = (data) => {
    return api.post("/cart/", data);
};

export const updateCartItem = (productId, quantity) => {
    return api.put("/cart/edit", {
        product_id: productId,
        quantity: quantity,
    });
};

export const removeCartItem = (productId) => {
    return api.delete(`/cart/remove?product_id=${productId}`);
};

// Place order (next module integration)
export const placeOrder = () => {
    return api.post("/orders/");
};

// Payment Simulation
export const simulatePayment = (orderId) => {
    return api.post(`/orders/payment/${orderId}`);
};