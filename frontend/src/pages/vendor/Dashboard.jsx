import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import EditProduct from "../../components/EditProducts";
import { useNavigate } from "react-router-dom";    
import { getVendorProducts, createProduct, updateProduct, deleteProduct } from "../../services/vendorService";
import { toast } from "react-toastify";

function VendorDashboard() {

    const navigate = useNavigate();

    const [showCreateForm, setShowCreateForm] = useState(false);

const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    category: ""
});

    const [products, setProducts] = useState([]);

    const [editingProduct, setEditingProduct] = useState(null);
 
    const handleCreateChange = (e) => {

    const { name, value } = e.target;

    setNewProduct({
        ...newProduct,
        [name]: value
    });

};

const handleCreate = async () => {

    try {

        await createProduct(newProduct);

        toast.success("Product created successfully!");

        setShowCreateForm(false);

        setNewProduct({
            name: "",
            description: "",
            price: "",
            stock: "",
            category: ""
        });

        fetchProducts();

    } catch (error) {

        console.log(error);

        toast.error(error.response?.data?.detail || "Product creation failed");

    }

};

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await getVendorProducts();
            setProducts(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleEdit = (product) => {
    setEditingProduct(product);
    };


    const handleChange = (e) => {

    const { name, value } = e.target;

    setEditingProduct({
        ...editingProduct,
        [name]: value
    });

};


const handleUpdate = async () => {

    try {

        await updateProduct(editingProduct.id, editingProduct);

        toast.success("Product updated successfully!");

        setEditingProduct(null);

        fetchProducts();

    } catch (error) {

        console.log(error);

        toast.error(error.response?.data?.detail || "Update failed");

    }

};

const handleDelete = async (productId) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {

        await deleteProduct(productId);

        toast.success("Product deleted successfully!");

        fetchProducts(); // Refresh product list

    } catch (error) {

        console.log(error);

        toast.error("Failed to delete product");

    }
};


    return(

        <DashboardLayout>

<div className="d-flex justify-content-between align-items-center mb-4">

    <h2>My Products</h2>

<button
    className="btn btn-success mb-4"
    onClick={() => setShowCreateForm(true)}
>
    Create Product
</button>


</div>

{showCreateForm && (

    <div className="card p-3 mb-4">

        <h4>Create Product</h4>

        <input
            className="form-control mb-2"
            name="name"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={handleCreateChange}
        />

        <textarea
            className="form-control mb-2"
            name="description"
            placeholder="Description"
            value={newProduct.description}
            onChange={handleCreateChange}
        />

        <input
            className="form-control mb-2"
            type="number"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={handleCreateChange}
        />

        <input
            className="form-control mb-2"
            type="number"
            name="stock"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={handleCreateChange}
        />

        <input
            className="form-control mb-3"
            name="category"
            placeholder="Category"
            value={newProduct.category}
            onChange={handleCreateChange}
        />

        <div className="d-flex gap-2 mt-3">

            <button
                className="btn btn-success me-2"
                onClick={handleCreate}
            >
                Create
            </button>

            <button
                className="btn btn-secondary"
                onClick={() => setShowCreateForm(false)}
            >
                Cancel
            </button>

        </div>

    </div>

)}



<div className="row">

    {products.map((product) => (

        <div
            key={product.id}
            className="col-md-4 mb-4"
        >
            <EditProduct
                product={product}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>

    ))}

</div>



        {editingProduct && (
    <div className="card p-3 mb-4">

        <h4>Edit Product</h4>

        <input
            className="form-control mb-2"
            name="name"
            value={editingProduct.name}
            onChange={handleChange}
        />

        <input
            className="form-control mb-2"
            name="price"
            value={editingProduct.price}
            onChange={handleChange}
        />

        <input
            className="form-control mb-2"
            name="stock"
            value={editingProduct.stock}
            onChange={handleChange}
        />

        <input
            className="form-control mb-3"
            name="category"
            value={editingProduct.category}
            onChange={handleChange}
        />
<div className="d-flex gap-2 mt-3">

    <button
        className="btn btn-success"
        onClick={handleUpdate}
    >
        Save
    </button>

    <button
        className="btn btn-secondary"
        onClick={() => setEditingProduct(null)}
    >
        Cancel
    </button>

</div>

    </div>
)}


        </DashboardLayout>

    )

}

export default VendorDashboard;