import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import OnlyProducts from "../../components/OnlyProducts";

function AdminProducts() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get("/products/list");
            setProducts(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <DashboardLayout>

            <h2>All Products (Admin View)</h2>

            <hr />

            <div className="row">

                {products.map((product) => (
                    <div key={product.id} className="col-md-4 mb-4">

                        <OnlyProducts product={product} />

                    </div>
                ))}

            </div>

        </DashboardLayout>
    );
}

export default AdminProducts;