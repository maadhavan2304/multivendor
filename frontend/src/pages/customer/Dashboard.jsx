import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard";
import { addToCart } from "../../services/cartService";
import {toast} from "react-toastify";

function Dashboard() {

    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState("");

    useEffect(() => {
    fetchProducts();
}, [category]);

const fetchProducts = async () => {

    try {

        const response = await getProducts(category);

        setProducts(response.data.data);

    }
    catch (error) {
        console.log(error);
    }

};

const handleAddToCart = async(product) => {

    try{
        await addToCart({
            product_id: product.id,
            quantity: 1
        });

        toast.success("Product added to cart");
    } 

    catch(error){
        console.log(error);
    }
}


    return (
        <DashboardLayout>

<div className="mb-4">

    <label className="form-label">
        Category
    </label>

    <select
        className="form-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
    >

        <option value="">All Products</option>

        <option value="electronics">Electronics</option>

        <option value="accessories">Accessories</option>

        <option value="mobiles">Mobiles</option>

        <option value="laptops">Laptops</option>

    </select>

</div>


<div className="row">

    {
        products.map((product) => (

            <div
                className="col-md-4 mb-4"
                key={product.id}
            >

                <ProductCard
    key={product.id}
    product={product}
    onAddToCart={handleAddToCart}
/>

            </div>

        ))
    }

</div>


        </DashboardLayout>
    );
}

export default Dashboard;