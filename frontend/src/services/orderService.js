import api from "./api";

// Order history
export const getOrders = () => {
    return api.get("/orders/list");
};

// Single order
export const getOrder = (orderId) => {
    return api.get(`/orders/${orderId}`);
};

// Payment
export const simulatePayment = (orderId) => {
    return api.post(`/payment/simulate/${orderId}`);
};