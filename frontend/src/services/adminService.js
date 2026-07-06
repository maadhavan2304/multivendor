import api from "./api";

export const getVendors = () => {
    return api.get("/admin/vendors");
};